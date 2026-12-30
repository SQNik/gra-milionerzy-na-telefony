'use strict';
// Serwer gry na żywo. Bez zależności: Node 18+, zdarzenia SSE w dół, POST w górę.
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const { RULES, QUESTIONS } = require('./public/questions.js');
const PORT = process.env.PORT || 3000;
const REVEAL_MS = Number(process.env.REVEAL_MS) || 7000;
const PUB = path.join(__dirname, 'public');
const rooms = new Map();

const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const campBelow = lv => Math.max(...RULES.CAMPS.filter(c => c <= lv));
const cleanName = n => String(n || '').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 14);
const fail = m => { throw Object.assign(new Error(m), { user: true }); };

function newCode() {
  const L = 'ABCDEFGHJKLMNPRSTUWZ';
  for (;;) { const c = Array.from({ length: 4 }, () => L[crypto.randomInt(L.length)]).join(''); if (!rooms.has(c)) return c; }
}
function addPlayer(room, name) {
  const taken = room.players.map(p => p.c);
  const p = { pid: crypto.randomBytes(16).toString('hex'), n: name, c: [0,1,2,3,4,5,6,7].find(i => !taken.includes(i)), conns: new Set() };
  resetPlayer(p); room.players.push(p); return p;
}
const resetPlayer = p => Object.assign(p, { lv: 0, st: 'climb', time: 0, gear: { rope: true, radio: true, swap: true } }, freshTurn());
const freshTurn = () => ({ pick: null, own: null, hidden: [], radio: false, bots: null, fromLv: null });
const online = p => p.conns.size > 0;

function draw(room, tier) {
  const raw = QUESTIONS[tier][room.order[tier].pop()];
  const a = shuffle(raw.a);
  return { q: raw.q, a, ok: a.indexOf(raw.a[0]) };
}
const qOf = (room, p) => p.own || room.q;

function ask(room) {
  room.phase = 'q';
  room.q = draw(room, Math.floor(room.round / 3));
  room.players.forEach(p => Object.assign(p, freshTurn()));
  room.start = Date.now();
  room.deadline = room.start + RULES.SECONDS * 1000;
  setTimer(room, RULES.SECONDS * 1000, () => reveal(room));
  push(room);
}
function setTimer(room, ms, fn) { clearTimeout(room.timer); room.timer = setTimeout(fn, ms); }
function reveal(room) {
  if (room.phase !== 'q') return;
  room.phase = 'reveal';
  for (const p of room.players) {
    if (p.st !== 'climb') continue;
    p.fromLv = p.lv;
    if (p.pick === null) p.time += Date.now() - room.start;
    if (p.pick === qOf(room, p).ok) { p.lv++; if (p.lv === 12) p.st = 'top'; }
    else { p.lv = campBelow(p.lv); p.st = 'fell'; }
  }
  room.deadline = Date.now() + REVEAL_MS;
  setTimer(room, REVEAL_MS, () => advance(room));
  push(room);
}
function advance(room) {
  if (room.phase !== 'reveal') return;
  room.round++;
  if (room.round >= 12 || !room.players.some(p => p.st === 'climb')) {
    clearTimeout(room.timer); room.phase = 'end'; push(room);
  } else ask(room);
}
// Odsłaniamy od razu, gdy wszyscy obecni wspinacze już odpowiedzieli
function maybeReveal(room) {
  if (room.phase !== 'q') return;
  const waiting = room.players.filter(p => p.st === 'climb' && p.pick === null);
  if (!waiting.some(online) && room.players.some(online)) reveal(room);
}
function botVotes(q, tier, hidden) {
  const v = [0, 0, 0, 0], wrong = [0, 1, 2, 3].filter(i => i !== q.ok && !hidden.includes(i));
  for (let i = 0; i < 10; i++) v[Math.random() < [.85, .7, .5, .35][tier] ? q.ok : wrong[crypto.randomInt(wrong.length)]]++;
  return v;
}
function viewFor(room, me) {
  const host = room.players.find(online) || room.players[0];
  const v = {
    room: room.code, phase: room.phase, round: room.round, host: host === me, me: room.players.indexOf(me),
    left: room.deadline ? Math.max(0, room.deadline - Date.now()) : 0,
    players: room.players.map(p => ({ n: p.n, c: p.c, lv: p.lv, st: p.st, time: p.time, on: online(p), done: p.pick !== null }))
  };
  if (room.phase === 'q' || room.phase === 'reveal') {
    const q = qOf(room, me);
    v.q = { q: q.q, a: q.a }; v.pick = me.pick; v.hidden = me.hidden; v.gear = me.gear; v.fromLv = me.fromLv;
    if (me.radio) {
      if (me.bots) { v.votes = me.bots; v.note = 'Baza jest pusta, więc doradza 10 głosów komputera'; }
      else {
        v.votes = [0, 0, 0, 0];
        room.players.filter(p => p.st !== 'climb' && p.pick !== null).forEach(p => v.votes[p.pick]++);
        v.note = 'Głosy znajomych z bazy, spływają na żywo';
      }
    }
    if (room.phase === 'reveal') v.ok = q.ok;
  }
  return v;
}
function push(room) {
  room.touched = Date.now();
  for (const p of room.players) if (p.conns.size) {
    const msg = 'data: ' + JSON.stringify(viewFor(room, p)) + '\n\n';
    p.conns.forEach(r => r.write(msg));
  }
}
function action(b) {
  if (b.a === 'create') {
    const name = cleanName(b.name) || fail('Wpisz swoje imię.');
    if (rooms.size >= 500) fail('Serwer jest pełny, spróbuj później.');
    const room = { code: newCode(), players: [], phase: 'lobby', round: 0, touched: Date.now() };
    rooms.set(room.code, room);
    return { room: room.code, pid: addPlayer(room, name).pid };
  }
  const room = rooms.get(String(b.room || '').toUpperCase()) || fail('Nie ma wyprawy o tym kodzie.');
  if (b.a === 'join') {
    const name = cleanName(b.name) || fail('Wpisz swoje imię.');
    if (room.phase !== 'lobby') fail('Ta wyprawa już ruszyła. Poczekaj na następną.');
    if (room.players.length >= RULES.MAX_PLAYERS) fail('Ekipa jest pełna (8 osób).');
    if (room.players.some(p => p.n.toLowerCase() === name.toLowerCase())) fail('To imię jest już zajęte.');
    const p = addPlayer(room, name); push(room);
    return { room: room.code, pid: p.pid };
  }
  const me = room.players.find(p => p.pid === b.pid) || fail('Nie jesteś w tej wyprawie.');
  const isHost = (room.players.find(online) || room.players[0]) === me;
  const climbing = room.phase === 'q' && me.st === 'climb' && me.pick === null;
  switch (b.a) {
    case 'start':
      if (!isHost || (room.phase !== 'lobby' && room.phase !== 'end')) return {};
      room.round = 0; room.order = QUESTIONS.map(t => shuffle(t.map((_, i) => i)));
      room.players = room.players.filter(p => online(p) || p === me);
      room.players.forEach(resetPlayer); ask(room); break;
    case 'lobby':
      if (isHost && room.phase === 'end') { room.phase = 'lobby'; room.players.forEach(resetPlayer); push(room); } break;
    case 'next': if (isHost) advance(room); break;
    case 'pick': {
      const i = b.i;
      if (room.phase !== 'q' || me.pick !== null || !Number.isInteger(i) || i < 0 || i > 3 || me.hidden.includes(i)) return {};
      me.pick = i;
      if (me.st === 'climb') me.time += Date.now() - room.start;
      push(room); maybeReveal(room); break;
    }
    case 'retreat':
      if (climbing && me.lv > 0) { me.st = 'back'; me.time += Date.now() - room.start; me.own = null; me.hidden = []; push(room); maybeReveal(room); } break;
    case 'gear': {
      if (!climbing || !Object.hasOwn(me.gear, b.g) || !me.gear[b.g]) return {};
      const q = qOf(room, me), tier = Math.floor(room.round / 3);
      me.gear[b.g] = false;
      if (b.g === 'rope') { me.hidden = shuffle([0, 1, 2, 3].filter(i => i !== q.ok)).slice(0, 2); if (me.bots) me.bots = botVotes(q, tier, me.hidden); }
      if (b.g === 'radio') {
        me.radio = true;
        const base = room.players.some(p => p !== me && p.st !== 'climb' && online(p));
        if (!base || me.own) me.bots = botVotes(q, tier, me.hidden);
      }
      if (b.g === 'swap') { me.own = draw(room, tier); me.hidden = []; me.radio = false; me.bots = null; }
      push(room); break;
    }
    case 'leave':
      me.conns.forEach(r => r.end()); room.players = room.players.filter(p => p !== me);
      if (!room.players.length) { clearTimeout(room.timer); rooms.delete(room.code); } else { push(room); maybeReveal(room); }
      break;
    default: fail('Nieznana akcja.');
  }
  return {};
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const json = (code, o) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(o)); };
  if (req.method === 'POST' && url.pathname === '/api') {
    let body = '';
    req.on('data', d => { body += d; if (body.length > 2000) req.destroy(); });
    req.on('end', () => {
      try { json(200, action(JSON.parse(body))); }
      catch (e) { if (!e.user && !(e instanceof SyntaxError)) console.error(e); json(400, { error: e.user ? e.message : 'Błędne żądanie.' }); }
    });
    return;
  }
  if (url.pathname === '/events') {
    const room = rooms.get(url.searchParams.get('room')), me = room && room.players.find(p => p.pid === url.searchParams.get('pid'));
    if (!me) return json(404, { error: 'Wyprawa wygasła.' });
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', 'X-Accel-Buffering': 'no' });
    res.write('retry: 1500\n\n');
    me.conns.add(res); push(room);
    const beat = setInterval(() => res.write(': ping\n\n'), 20000);
    req.on('close', () => { clearInterval(beat); me.conns.delete(res); push(room); maybeReveal(room); });
    return;
  }
  const file = { '/': 'index.html', '/index.html': 'index.html', '/questions.js': 'questions.js' }[url.pathname];
  if (!file) { res.writeHead(404); return res.end('404'); }
  let out = fs.readFileSync(path.join(PUB, file), 'utf8');
  if (file === 'index.html') out = out.replace('<html lang="pl"', '<html lang="pl" data-live'); // włącza tryb na żywo
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)], 'Cache-Control': 'no-cache' }); res.end(out);
}).listen(PORT, () => {
  console.log(`Ośmiotysięcznik działa: http://localhost:${PORT}`);
  for (const list of Object.values(os.networkInterfaces())) for (const n of list) if (n.family === 'IPv4' && !n.internal) console.log(`Telefony w tej samej sieci Wi-Fi: http://${n.address}:${PORT}`);
});
setInterval(() => { // sprzątanie porzuconych wypraw
  for (const [c, r] of rooms) if (!r.players.some(online) && Date.now() - r.touched > 600000) { clearTimeout(r.timer); rooms.delete(c); }
}, 60000).unref();
