// Baza pytań i zasady wyprawy. Wspólne dla strony i serwera.
// Format: pytanie|poprawna|błędna|błędna|błędna. Cztery poziomy trudności, po co najmniej 24 pytania.
(function (root) {
  const RULES = {
    // Wysokość po 0, 1, 2 ... 12 poprawnych odpowiedziach
    ALT: [0, 600, 1200, 1800, 2500, 3200, 3900, 4600, 5300, 6000, 6700, 7400, 8000],
    CAMPS: [0, 4, 8], // po ilu odpowiedziach stoi obóz (wysokość gwarantowana)
    SECONDS: 45,
    MAX_PLAYERS: 8
  };
  const RAW = [`
Ile minut ma godzina?|60|30|90|100
Które owady robią miód?|Pszczoły|Mrówki|Komary|Ważki
Które miasto jest stolicą Polski?|Warszawa|Kraków|Gdańsk|Poznań
Jaki kolor powstanie po zmieszaniu żółtej i niebieskiej farby?|Zielony|Pomarańczowy|Fioletowy|Brązowy
Ile nóg ma pająk?|8|6|10|12
Który miesiąc następuje po czerwcu?|Lipiec|Maj|Sierpień|Wrzesień
Jak nazywa się zamarznięta woda?|Lód|Para|Rosa|Mgła
Który owoc jest podstawą szarlotki?|Jabłko|Gruszka|Śliwka|Wiśnia
Jak nazywa się młode psa?|Szczenię|Źrebię|Cielę|Kocię
Ilu piłkarzy jednej drużyny zaczyna mecz na boisku?|11|9|10|12
Nad którym morzem leży Gdynia?|Bałtyckim|Północnym|Czarnym|Śródziemnym
Ile boków ma sześciokąt?|6|5|7|8
Co mierzy termometr?|Temperaturę|Ciśnienie|Wilgotność|Prędkość
Który instrument ma czarne i białe klawisze?|Fortepian|Skrzypce|Flet|Harfa
Które zwierzę nazywa się królem zwierząt?|Lew|Tygrys|Niedźwiedź|Słoń
Ile dni ma rok przestępny?|366|364|365|367
Z czego tradycyjnie robi się frytki?|Z ziemniaków|Z marchwi|Z dyni|Z ryżu
Jak nazywa się kopulasty dom ze śniegu?|Igloo|Jurta|Tipi|Szałas
Ile to jest 7 razy 8?|56|48|54|64
Który metal przyciąga zwykły magnes?|Żelazo|Złoto|Aluminium|Miedź
Kto zawodowo gasi pożary?|Strażak|Hydraulik|Listonosz|Leśniczy
Jaki jest wzór chemiczny wody?|H₂O|CO₂|O₂|NaCl
Który kraj na mapie przypomina but?|Włochy|Grecja|Hiszpania|Norwegia
Na którym kontynencie leży Kenia?|W Afryce|W Azji|W Europie|W Ameryce Południowej
`, `
Jaki jest najwyższy szczyt Polski?|Rysy|Śnieżka|Giewont|Babia Góra
Które miasto jest stolicą Australii?|Canberra|Sydney|Melbourne|Perth
Kto napisał „Pana Tadeusza”?|Adam Mickiewicz|Juliusz Słowacki|Cyprian Norwid|Aleksander Fredro
W którym roku odbyła się bitwa pod Grunwaldem?|1410|1385|1466|1525
Jaka jest najdłuższa rzeka w Polsce?|Wisła|Odra|Warta|Bug
Która planeta krąży najbliżej Słońca?|Merkury|Wenus|Mars|Ziemia
Jaki jest symbol chemiczny złota?|Au|Ag|Zn|Go
Ile strun ma klasyczna gitara?|6|4|5|8
Które miasto jest stolicą Kanady?|Ottawa|Toronto|Vancouver|Montreal
Kto namalował „Mona Lisę”?|Leonardo da Vinci|Michał Anioł|Rafael Santi|Sandro Botticelli
Ile zębów ma dorosły człowiek z kompletem ósemek?|32|28|30|36
Który ocean jest największy?|Spokojny|Atlantycki|Indyjski|Arktyczny
Jaki gaz rośliny pobierają podczas fotosyntezy?|Dwutlenek węgla|Azot|Tlen|Hel
Kto napisał „Krzyżaków”?|Henryk Sienkiewicz|Stefan Żeromski|Władysław Reymont|Bolesław Prus
W którym mieście stoi Koloseum?|W Rzymie|W Atenach|W Neapolu|W Mediolanie
Która planeta Układu Słonecznego jest największa?|Jowisz|Saturn|Uran|Neptun
Ile województw ma Polska?|16|14|17|18
Jaka waluta obowiązuje w Japonii?|Jen|Juan|Won|Ringgit
Który narząd wytwarza insulinę?|Trzustka|Wątroba|Śledziona|Nerka
W którym roku Polska wstąpiła do Unii Europejskiej?|2004|1999|2002|2007
Które zwierzę jest największym ssakiem?|Płetwal błękitny|Słoń afrykański|Kaszalot|Orka
Kto napisał „O obrotach sfer niebieskich”?|Mikołaj Kopernik|Galileusz|Johannes Kepler|Jan Heweliusz
Które miasto jest stolicą Portugalii?|Lizbona|Porto|Madryt|Faro
Kto skomponował „Cztery pory roku”?|Antonio Vivaldi|Wolfgang Amadeus Mozart|Fryderyk Chopin|Giuseppe Verdi
`, `
Kto wraz z Leszkiem Cichym zdobył zimą Mount Everest w 1980 roku?|Krzysztof Wielicki|Jerzy Kukuczka|Wojciech Kurtyka|Maciej Berbeka
Jaki jest najwyższy szczyt Afryki?|Kilimandżaro|Mount Kenya|Dżabal Tubkal|Góra Stanleya
Które miasto jest stolicą Mongolii?|Ułan Bator|Astana|Taszkent|Biszkek
W którym roku otwarto mur berliński?|1989|1987|1990|1991
Który pierwiastek ma symbol K?|Potas|Wapń|Krypton|Kobalt
Kto napisał „Zbrodnię i karę”?|Fiodor Dostojewski|Lew Tołstoj|Antoni Czechow|Michaił Bułhakow
Kto namalował „Guernicę”?|Pablo Picasso|Salvador Dalí|Joan Miró|Francisco Goya
W czym mierzy się opór elektryczny?|W omach|W woltach|W amperach|W watach
Kto dostał literacką Nagrodę Nobla w 1996 roku?|Wisława Szymborska|Czesław Miłosz|Olga Tokarczuk|Zbigniew Herbert
Czym zajmuje się mykologia?|Grzybami|Mięśniami|Mrówkami|Mchami
Które miasto jest stolicą Nowej Zelandii?|Wellington|Auckland|Christchurch|Hamilton
Która cieśnina oddziela Hiszpanię od Maroka?|Gibraltarska|Bosfor|Kaletańska|Dardanele
Kto był ostatnim królem Polski?|Stanisław August Poniatowski|August III Sas|Stanisław Leszczyński|Jan III Sobieski
Kto napisał „Lalkę”?|Bolesław Prus|Eliza Orzeszkowa|Stefan Żeromski|Henryk Sienkiewicz
Które jezioro w Polsce ma największą powierzchnię?|Śniardwy|Mamry|Łebsko|Hańcza
Które jezioro świata jest najgłębsze?|Bajkał|Tanganika|Wiktorii|Górne
W którym państwie leży Machu Picchu?|W Peru|W Meksyku|W Boliwii|W Ekwadorze
Która z tych liczb jest pierwsza?|97|87|91|93
Ile symfonii ukończył Ludwig van Beethoven?|9|5|7|12
Jaka witamina powstaje w skórze pod wpływem słońca?|D|A|C|K
Jaki język jest urzędowy w Brazylii?|Portugalski|Hiszpański|Francuski|Angielski
Kto wynalazł dynamit?|Alfred Nobel|Thomas Edison|Nikola Tesla|Rudolf Diesel
Kto odkrył penicylinę?|Alexander Fleming|Ludwik Pasteur|Robert Koch|Edward Jenner
Kto na podstawie grochu opisał prawa dziedziczenia?|Gregor Mendel|Karol Darwin|Karol Linneusz|Francis Crick
Który filozof napisał „Myślę, więc jestem”?|Kartezjusz|Platon|Immanuel Kant|Blaise Pascal
Która góra jest druga pod względem wysokości na świecie?|K2|Kanczendzonga|Lhotse|Makalu
`, `
Które miasto jest stolicą Burkina Faso?|Wagadugu|Bamako|Niamey|Lomé
W którym roku zawarto unię lubelską?|1569|1413|1505|1573
Który pierwiastek ma liczbę atomową 74?|Wolfram|Tantal|Osm|Platyna
Kto pierwszy zdobył wszystkie ośmiotysięczniki?|Reinhold Messner|Jerzy Kukuczka|Edmund Hillary|Erhard Loretan
Który księżyc ma gęstą atmosferę?|Tytan|Europa|Io|Ganimedes
Kto napisał „Ulissesa”?|James Joyce|Samuel Beckett|Oscar Wilde|Marcel Proust
Kto namalował „Straż nocną”?|Rembrandt|Johannes Vermeer|Peter Paul Rubens|Frans Hals
W którym roku Turcy osmańscy zdobyli Konstantynopol?|1453|1204|1389|1492
Które miasto jest stolicą Bhutanu?|Thimphu|Katmandu|Dakka|Male
Który niemetal jest cieczą w temperaturze pokojowej?|Brom|Jod|Chlor|Siarka
Gdzie, oprócz Osnabrück, podpisano w 1648 roku pokój westfalski?|W Münsterze|W Augsburgu|W Wiedniu|W Pradze
Do której potęgi trzeba podnieść 2, by otrzymać 1024?|10|8|9|12
Która kość człowieka jest najmniejsza?|Strzemiączko|Kowadełko|Młoteczek|Kość grochowata
W czym mierzy się indukcję magnetyczną?|W teslach|W weberach|W henrach|W faradach
Który cesarz współwydał edykt mediolański w 313 roku?|Konstantyn Wielki|Dioklecjan|Trajan|Neron
Które państwo w kontynentalnej Afryce ma najmniejszą powierzchnię?|Gambia|Togo|Lesotho|Dżibuti
Kto wyreżyserował „Siódmą pieczęć”?|Ingmar Bergman|Federico Fellini|Andriej Tarkowski|Carl Theodor Dreyer
Kto skomponował operę „Król Roger”?|Karol Szymanowski|Stanisław Moniuszko|Witold Lutosławski|Krzysztof Penderecki
Jaka waluta obowiązuje w Wietnamie?|Dong|Kip|Baht|Riel
Która rzeka płynie przez Bagdad?|Tygrys|Eufrat|Jordan|Indus
Ile wynosi suma liczb od 1 do 100?|5050|4950|5000|5100
Która skała powstaje z przeobrażenia wapienia?|Marmur|Granit|Bazalt|Gnejs
Który statek z wyprawy Magellana opłynął świat?|Victoria|Trinidad|Concepción|San Antonio
Które miasto jest stolicą Mjanmy?|Naypyidaw|Rangun|Mandalaj|Wientian
`];
  const QUESTIONS = RAW.map(t => t.trim().split('\n').map(l => {
    const [q, ...a] = l.split('|');
    return { q, a }; // a[0] to zawsze poprawna odpowiedź; kolejność miesza gra
  }));
  const api = { RULES, QUESTIONS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.WYPRAWA = api;
})(typeof self !== 'undefined' ? self : this);
