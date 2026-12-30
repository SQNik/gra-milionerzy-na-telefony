'use strict';
// Serwer gry na żywo. Bez zależności: Node 18+, zdarzenia SSE w dół, POST w górę.
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const { RULES, QUESTIONS, mix, fork, make, forecast, seconds, campBelow, botVotes, openChest } = require('./public/questions.js');
const PORT = process.env.PORT || 3000;
const REVEAL_MS = Number(process.env.REVEAL_MS) || 9000;
const FORK_MS = Number(process.env.FORK_MS) || 10000;
const GRACE_MS = Number(process.env.GRACE_MS) || 8000; // tyle czekamy na gracza, któremu zerwało połączenie
const PUB = path.join(__dirname, 'public');
const rooms = new Map();

const shuffle = a => mix(a, Math.random);
const cleanName = n => String(n || '').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 14);
const fail = m => { throw Object.assign(new Error(m), { user: true }); };

function newCode() {
  const L = 'ABCDEFGHJKLMNPRSTUWZ';
  for (;;) { const c = Array.from({ length: 4 }, () => L[crypto.randomInt(L.length)]).join(''); if (!rooms.has(c)) return c; }
}
function addPlayer(room, name, face) {
  const taken = room.players.map(p => p.c);
  const p = { pid: crypto.randomBytes(16).toString('hex'), n: name, f: Number.isInteger(face) && face >= 0 && face < 6 ? face : 0, c: [0,1,2,3,4,5,6,7].find(i => !taken.includes(i)), conns: new Set() };
  resetPlayer(p); room.players.push(p); return p;
}
const resetPlayer = p => Object.assign(p, { lv: 0, st: 'climb', time: 0, h: '', gear: { rope: true, radio: true, swap: true } }, freshTurn());
const freshTurn = () => ({ pick: null, own: null, hidden: [], radio: false, bots: null, fromLv: null, vote: null, gift: null, ms: 0 });
const online = p => p.conns.size > 0;
const present = p => online(p) || Date.now() - (p.offAt || 0) < GRACE_MS;

const tierOf = room => Math.floor(room.round / 3);
const qOf = (room, p) => p.own || room.q;

// Rozwidlenie: ekipa głosuje, którą kategorią idzie dalej
function choose(room) {
  room.phase = 'fork';
  room.opts = fork(room.order[tierOf(room)], tierOf(room));
  room.players.forEach(p => Object.assign(p, freshTurn()));
  room.deadline = Date.now() + FORK_MS;
  setTimer(room, FORK_MS, () => ask(room));
  push(room);
}
const forkVotes = room => [0, 1].map(i => room.players.filter(p => p.st === 'climb' && p.vote === i).length);
function ask(room) {
  if (room.phase !== 'fork') return;
  const [a, b] = forkVotes(room), i = a === b ? crypto.randomInt(2) : a > b ? 0 : 1, ms = seconds(room.sky[room.round]) * 1000;
  room.phase = 'q';
  room.q = make(tierOf(room), room.opts[i], Math.random);
  room.start = Date.now();
  room.deadline = room.start + ms;
  setTimer(room, ms, () => reveal(room));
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
    if (p.pick === qOf(room, p).ok) {
      p.lv++; p.h += 'T'; if (p.lv === 12) p.st = 'top';
      if (room.sky[room.round] === 'chest') p.gift = openChest(p.gear);
    } else { p.lv = campBelow(p.lv); p.h += 'F'; p.st = 'fell'; }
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
  } else choose(room);
}
// Odsłaniamy od razu, gdy wszyscy obecni wspinacze już odpowiedzieli
function maybeReveal(room) {
  if (room.phase === 'fork' && room.players.some(online) && !room.players.some(p => p.st === 'climb' && present(p) && p.vote === null)) return ask(room);
  if (room.phase !== 'q') return;
  const waiting = room.players.filter(p => p.st === 'climb' && p.pick === null);
  if (!waiting.some(present) && room.players.some(online)) reveal(room);
}
function viewFor(room, me) {
  const host = room.players.find(online) || room.players[0];
  const v = {
    room: room.code, phase: room.phase, round: room.round, host: host === me, me: room.players.indexOf(me),
    left: room.deadline ? Math.max(0, room.deadline - Date.now()) : 0,
    players: room.players.map(p => ({ n: p.n, c: p.c, f: p.f, h: p.h, sh: p.shout && Date.now() - p.shout.at < 4000 ? p.shout.i : null, lv: p.lv, st: p.st, time: p.time, on: online(p), done: room.phase === 'fork' ? p.vote !== null : p.pick !== null }))
  };
  if (room.sky) v.sky = room.sky[room.round] || null;
  if (room.phase === 'fork') { v.cats = room.opts.map(i => QUESTIONS[tierOf(room)][i].cat); v.vote = me.vote; v.votes = forkVotes(room); }
  if (room.phase === 'q' || room.phase === 'reveal') {
    const q = qOf(room, me);
    v.q = { q: q.q, a: q.a, cat: q.cat, id: q.id }; v.pick = me.pick; v.hidden = me.hidden; v.gear = me.gear; v.fromLv = me.fromLv;
    if (me.radio) {
      if (me.bots) { v.votes = me.bots; v.note = 'Baza jest pusta, więc doradza 10 głosów komputera'; }
      else {
        v.votes = [0, 0, 0, 0];
        room.players.filter(p => p.st !== 'climb' && p.pick !== null).forEach(p => v.votes[p.pick]++);
        v.note = 'Głosy znajomych z bazy, spływają na żywo';
      }
    }
    if (room.phase === 'reveal') Object.assign(v, { ok: q.ok, fact: q.fact, gift: me.gift, ms: me.ms });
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
    return { room: room.code, pid: addPlayer(room, name, b.face).pid };
  }
  const room = rooms.get(String(b.room || '').toUpperCase()) || fail('Nie ma wyprawy o tym kodzie.');
  if (b.a === 'join') {
    const name = cleanName(b.name) || fail('Wpisz swoje imię.');
    if (room.phase !== 'lobby') fail('Ta wyprawa już ruszyła. Poczekaj na następną.');
    if (room.players.length >= RULES.MAX_PLAYERS) fail('Ekipa jest pełna (8 osób).');
    if (room.players.some(p => p.n.toLowerCase() === name.toLowerCase())) fail('To imię jest już zajęte.');
    const p = addPlayer(room, name, b.face); push(room);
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
      room.players.forEach(resetPlayer); room.sky = forecast(Math.random); choose(room); break;
    case 'lobby':
      if (isHost && room.phase === 'end') { room.phase = 'lobby'; room.players.forEach(resetPlayer); push(room); } break;
    case 'next': if (isHost) advance(room); break;
    case 'fork':
      if (room.phase === 'fork' && me.st === 'climb' && me.vote === null && (b.i === 0 || b.i === 1)) { me.vote = b.i; push(room); maybeReveal(room); } break;
    case 'shout':
      if (!RULES.SHOUTS[b.i] || (me.shout && Date.now() - me.shout.at < 1500)) return {};
      me.shout = { i: b.i, at: Date.now() }; push(room);
      setTimeout(() => push(room), 4100).unref(); break;
    case 'pick': {
      const i = b.i;
      if (room.phase !== 'q' || me.pick !== null || !Number.isInteger(i) || i < 0 || i > 3 || me.hidden.includes(i)) return {};
      me.pick = i;
      if (me.st === 'climb') { me.ms = Date.now() - room.start; me.time += me.ms; }
      push(room); maybeReveal(room); break;
    }
    case 'retreat':
      if (climbing && me.lv > 0) { me.st = 'back'; me.time += Date.now() - room.start; me.h += 'B'; me.own = null; me.hidden = []; push(room); maybeReveal(room); } break;
    case 'gear': {
      if (!climbing || !Object.hasOwn(me.gear, b.g) || !me.gear[b.g] || room.sky[room.round] === 'wind') return {};
      const q = qOf(room, me), tier = tierOf(room);
      me.gear[b.g] = false;
      if (b.g === 'rope') { me.hidden = shuffle([0, 1, 2, 3].filter(i => i !== q.ok)).slice(0, 2); if (me.bots) me.bots = botVotes(q, tier, me.hidden); }
      if (b.g === 'radio') {
        me.radio = true;
        const base = room.players.some(p => p !== me && p.st !== 'climb' && online(p));
        if (!base || me.own) me.bots = botVotes(q, tier, me.hidden);
      }
      if (b.g === 'swap') { me.own = make(tier, room.order[tier].pop(), Math.random); me.hidden = []; me.radio = false; me.bots = null; }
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
    req.on('close', () => { clearInterval(beat); me.conns.delete(res); me.offAt = Date.now(); push(room); });
    return;
  }
  const file = { '/': 'index.html', '/index.html': 'index.html', '/questions.js': 'questions.js', '/qrcode.js': 'qrcode.js' }[url.pathname];
  if (!file) { res.writeHead(404); return res.end('404'); }
  let out = fs.readFileSync(path.join(PUB, file), 'utf8');
  if (file === 'index.html') out = out.replace('<html lang="pl"', '<html lang="pl" data-live'); // włącza tryb na żywo
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)], 'Cache-Control': 'no-cache' }); res.end(out);
}).listen(PORT, () => {
  console.log(`Ośmiotysięcznik działa: http://localhost:${PORT}`);
  for (const list of Object.values(os.networkInterfaces())) for (const n of list) if (n.family === 'IPv4' && !n.internal) console.log(`Telefony w tej samej sieci Wi-Fi: http://${n.address}:${PORT}`);
});
setInterval(() => rooms.forEach(maybeReveal), 1000).unref(); // nieobecni nie blokują reszty
setInterval(() => { // sprzątanie porzuconych wypraw
  for (const [c, r] of rooms) if (!r.players.some(online) && Date.now() - r.touched > 600000) { clearTimeout(r.timer); rooms.delete(c); }
}, 60000).unref();
