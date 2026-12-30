// Baza pytań i zasady wyprawy. Wspólne dla strony i serwera.
// Wiersz: pytanie|poprawna|błędna|błędna|błędna|ciekawostka (ciekawostka jest opcjonalna)
// "@G" itd. ustawia kategorię kolejnych wierszy. Cztery poziomy trudności, po co najmniej 45 pytań.
(function (root) {
  const RULES = {
    // Wysokość po 0, 1, 2 ... 12 poprawnych odpowiedziach
    ALT: [0, 600, 1200, 1800, 2500, 3200, 3900, 4600, 5300, 6000, 6700, 7400, 8000],
    CAMPS: [0, 4, 8], // po ilu odpowiedziach stoi obóz (wysokość gwarantowana)
    SECONDS: 45,
    MAX_PLAYERS: 8,
    CATS: { G: 'Świat', H: 'Historia', N: 'Nauka', P: 'Przyroda', K: 'Kultura', R: 'Rozmaitości' },
    WEATHER: {
      sun: { n: 'Słońce', d: '15 sekund więcej na odpowiedź', s: 60 },
      storm: { n: 'Burza', d: 'tylko 25 sekund na odpowiedź', s: 25 },
      wind: { n: 'Wichura', d: 'sprzęt zostaje w plecaku', s: 45 },
      chest: { n: 'Skrzynia', d: 'dobra odpowiedź oddaje zużyty sprzęt', s: 45 }
    },
    SHOUTS: ['Dawaj!', 'Uff!', 'Wiedziałem!', 'To był strzał', 'Czekam na Was', 'Brawo!']
  };
  const RAW = [`
@G
Które miasto jest stolicą Polski?|Warszawa|Kraków|Gdańsk|Poznań
Nad którym morzem leży Gdynia?|Bałtyckim|Północnym|Czarnym|Śródziemnym
Który kraj na mapie przypomina but?|Włochy|Grecja|Hiszpania|Norwegia
Na którym kontynencie leży Kenia?|W Afryce|W Azji|W Europie|W Ameryce Południowej
W którym mieście stoi wieża Eiffla?|W Paryżu|W Londynie|W Rzymie|W Madrycie
Jaki kierunek jest przeciwny do północy?|Południe|Wschód|Zachód|Północny wschód
W którym kraju stoją piramidy w Gizie?|W Egipcie|W Meksyku|W Grecji|W Indiach
W których górach leży Zakopane?|W Tatrach|W Sudetach|W Bieszczadach|W Górach Świętokrzyskich|Zakopane leży u podnóża Tatr, a najwyższy polski szczyt, Rysy, jest niedaleko.
Które miasto jest stolicą Niemiec?|Berlin|Monachium|Hamburg|Kolonia
Gdzie w naturze żyją pingwiny cesarskie?|Na Antarktydzie|W Arktyce|Na Alasce|Na Grenlandii|Pingwiny i niedźwiedzie polarne nigdy się w naturze nie spotykają: żyją na przeciwnych krańcach Ziemi.
@H
Jaki stwór według legendy mieszkał pod Wawelem?|Smok|Bazyliszek|Gryf|Jednorożec
Który książę przyjął chrzest w 966 roku?|Mieszko I|Bolesław Chrobry|Kazimierz Wielki|Władysław Łokietek
Kto w średniowieczu walczył konno, w zbroi?|Rycerz|Gladiator|Muszkieter|Pirat
Jak tytułowano władcę starożytnego Egiptu?|Faraon|Cesarz|Sułtan|Car
Kto dopłynął do Ameryki w 1492 roku?|Krzysztof Kolumb|Ferdynand Magellan|Vasco da Gama|James Cook|Kolumb do końca życia utrzymywał, że dotarł do Azji.
Ile lat ma wiek?|100|10|50|1000
Gdzie walczyli gladiatorzy?|Na arenie|Na forum|W termach|Na akwedukcie
Które miasto było stolicą Polski tuż przed Warszawą?|Kraków|Gniezno|Lublin|Wrocław
Jak nazywali się dawni skandynawscy żeglarze i wojownicy?|Wikingowie|Hunowie|Celtowie|Rzymianie
Jakie święto obchodzimy w Polsce 11 listopada?|Święto Niepodległości|Święto Konstytucji|Święto Pracy|Święto Flagi
@N
Ile minut ma godzina?|60|30|90|100
Ile to jest 7 razy 8?|56|48|54|64
Ile boków ma sześciokąt?|6|5|7|8
Co mierzy termometr?|Temperaturę|Ciśnienie|Wilgotność|Prędkość
Który metal przyciąga zwykły magnes?|Żelazo|Złoto|Aluminium|Miedź
Jaki jest wzór chemiczny wody?|H₂O|CO₂|O₂|NaCl
W ilu stopniach Celsjusza wrze woda na poziomie morza?|100|80|90|120|Na szczycie Mount Everestu woda wrze już w około 70 stopniach.
Wokół czego krąży Ziemia?|Wokół Słońca|Wokół Księżyca|Wokół Marsa|Wokół Jowisza
Do czego służy mikroskop?|Do oglądania małych rzeczy|Do oglądania gwiazd|Do mierzenia wagi|Do nagrywania dźwięku
Ile wynosi połowa ze 150?|75|65|70|80
@P
Które owady robią miód?|Pszczoły|Mrówki|Komary|Ważki
Ile nóg ma pająk?|8|6|10|12|Pająki to pajęczaki, a nie owady. Owady mają sześć nóg.
Które zwierzę nazywa się królem zwierząt?|Lew|Tygrys|Niedźwiedź|Słoń
Jak nazywa się młode psa?|Szczenię|Źrebię|Cielę|Kocię
Na którym drzewie rosną żołędzie?|Na dębie|Na buku|Na klonie|Na brzozie
Co głównie je panda wielka?|Bambus|Ryby|Owoce|Orzechy
Który z tych ptaków nie lata?|Pingwin|Bocian|Orzeł|Łabędź
Które zwierzę ma trąbę?|Słoń|Hipopotam|Żyrafa|Wielbłąd
W co przemienia się gąsienica?|W motyla|W pająka|W ślimaka|W żabę
Które zwierzę słynie ze zmiany koloru skóry?|Kameleon|Krokodyl|Żółw|Jeż
@K
Który instrument ma czarne i białe klawisze?|Fortepian|Skrzypce|Flet|Harfa
Komu w bajce rósł nos, gdy kłamał?|Pinokiowi|Kopciuszkowi|Jasiowi|Kotu w butach
Ile strun mają skrzypce?|4|3|5|6
Kto kieruje grą orkiestry?|Dyrygent|Reżyser|Sufler|Kustosz
Kto tworzy posągi?|Rzeźbiarz|Malarz|Kompozytor|Introligator
Jaki kolor powstanie z żółtej i niebieskiej farby?|Zielony|Pomarańczowy|Fioletowy|Brązowy
Gdzie aktorzy grają na żywo na scenie?|W teatrze|W kinie|W muzeum|W bibliotece
Kto napisał wiersz „Lokomotywa”?|Julian Tuwim|Jan Brzechwa|Maria Konopnicka|Aleksander Fredro
Kto wymyślił postać pana Kleksa?|Jan Brzechwa|Julian Tuwim|Henryk Sienkiewicz|Janusz Korczak
Ile osób śpiewa w duecie?|2|3|4|5
W jakim tańcu tancerki stają na czubkach palców?|W balecie|W tangu|W walcu|W polce
@R
Ilu piłkarzy jednej drużyny zaczyna mecz na boisku?|11|9|10|12
Który owoc jest podstawą szarlotki?|Jabłko|Gruszka|Śliwka|Wiśnia
Z czego tradycyjnie robi się frytki?|Z ziemniaków|Z marchwi|Z dyni|Z ryżu
Kto zawodowo gasi pożary?|Strażak|Hydraulik|Listonosz|Leśniczy
Który miesiąc następuje po czerwcu?|Lipiec|Maj|Sierpień|Wrzesień
Ile dni ma rok przestępny?|366|364|365|367
Jak nazywa się kopulasty dom ze śniegu?|Igloo|Jurta|Tipi|Szałas
Jak nazywa się zamarznięta woda?|Lód|Para|Rosa|Mgła
Z czego robi się masło?|Ze śmietany|Z mąki|Z jajek|Z drożdży
Ile kół jest na fladze olimpijskiej?|5|4|6|7
`, `
@G
Jaki jest najwyższy szczyt Polski?|Rysy|Śnieżka|Giewont|Babia Góra|Polski wierzchołek Rysów ma 2499 metrów. Najwyższy, 2503 metry, leży po stronie słowackiej.
Które miasto jest stolicą Australii?|Canberra|Sydney|Melbourne|Perth|Canberrę zbudowano od zera, bo o miano stolicy spierały się Sydney i Melbourne.
Jaka jest najdłuższa rzeka w Polsce?|Wisła|Odra|Warta|Bug
Które miasto jest stolicą Kanady?|Ottawa|Toronto|Vancouver|Montreal
Który ocean jest największy?|Spokojny|Atlantycki|Indyjski|Arktyczny
W którym mieście stoi Koloseum?|W Rzymie|W Atenach|W Neapolu|W Mediolanie
Ile województw ma Polska?|16|14|17|18
Które miasto jest stolicą Portugalii?|Lizbona|Porto|Madryt|Faro
Która rzeka płynie przez Londyn?|Tamiza|Sekwana|Ren|Dunaj
Które państwo ma najwięcej mieszkańców?|Indie|Chiny|Stany Zjednoczone|Indonezja|Według szacunków ONZ Indie wyprzedziły Chiny w 2023 roku.
@H
W którym roku odbyła się bitwa pod Grunwaldem?|1410|1385|1466|1525
W którym roku Polska wstąpiła do Unii Europejskiej?|2004|1999|2002|2007
W którym roku wybuchła II wojna światowa?|1939|1914|1937|1941
W którym roku Polska odzyskała niepodległość?|1918|1905|1920|1945
W którym roku uchwalono Konstytucję 3 maja?|1791|1772|1795|1807
Kogo pokonano pod Waterloo w 1815 roku?|Napoleona|Ludwika XIV|Fryderyka II|Piotra I
Kto w 1025 roku został pierwszym królem Polski?|Bolesław Chrobry|Mieszko I|Bolesław Krzywousty|Przemysł II
W którym roku zatonął „Titanic”?|1912|1905|1918|1923
Kto był pierwszym prezydentem Stanów Zjednoczonych?|George Washington|Abraham Lincoln|Thomas Jefferson|John Adams
Który Polak został papieżem w 1978 roku?|Karol Wojtyła|Stefan Wyszyński|Józef Glemp|Adam Sapieha
@N
Która planeta krąży najbliżej Słońca?|Merkury|Wenus|Mars|Ziemia
Jaki jest symbol chemiczny złota?|Au|Ag|Zn|Go|Symbol pochodzi od łacińskiej nazwy złota: aurum.
Która planeta Układu Słonecznego jest największa?|Jowisz|Saturn|Uran|Neptun
Jaki gaz rośliny pobierają podczas fotosyntezy?|Dwutlenek węgla|Azot|Tlen|Hel
Kto napisał „O obrotach sfer niebieskich”?|Mikołaj Kopernik|Galileusz|Johannes Kepler|Jan Heweliusz
Ile stopni ma suma kątów trójkąta na płaszczyźnie?|180|90|270|360
Kto stworzył teorię względności?|Albert Einstein|Isaac Newton|Niels Bohr|Max Planck
Za co w komputerze odpowiada CPU?|Za obliczenia|Za chłodzenie|Za zasilanie|Za łączność z siecią
Ile bitów ma bajt?|8|4|10|16
Ile to jest 12 do kwadratu?|144|124|132|148
@P
Który narząd wytwarza insulinę?|Trzustka|Wątroba|Śledziona|Nerka
Które zwierzę jest największym ssakiem?|Płetwal błękitny|Słoń afrykański|Kaszalot|Orka
Ile zębów ma dorosły człowiek z kompletem ósemek?|32|28|30|36
Które zwierzę jest najwyższe na świecie?|Żyrafa|Słoń|Wielbłąd|Struś
Które zwierzę lądowe biega najszybciej?|Gepard|Lew|Antylopa gnu|Zając
Ile serc ma ośmiornica?|3|1|2|8|Dwa serca tłoczą krew przez skrzela, a trzecie do reszty ciała.
Jak nazywa się samica jelenia?|Łania|Locha|Klępa|Koza
Który ptak składa największe jaja?|Struś|Orzeł|Łabędź|Pingwin
Które drzewo iglaste gubi igły na zimę?|Modrzew|Świerk|Sosna|Jodła
W którym narządzie krew pobiera tlen?|W płucach|W wątrobie|W nerkach|W żołądku
@K
Kto napisał „Pana Tadeusza”?|Adam Mickiewicz|Juliusz Słowacki|Cyprian Norwid|Aleksander Fredro
Kto namalował „Mona Lisę”?|Leonardo da Vinci|Michał Anioł|Rafael Santi|Sandro Botticelli
Kto napisał „Krzyżaków”?|Henryk Sienkiewicz|Stefan Żeromski|Władysław Reymont|Bolesław Prus
Kto skomponował „Cztery pory roku”?|Antonio Vivaldi|Wolfgang Amadeus Mozart|Fryderyk Chopin|Giuseppe Verdi
Ile strun ma klasyczna gitara?|6|4|5|8
Kto napisał „Romea i Julię”?|William Szekspir|Charles Dickens|Molier|Oscar Wilde
Kto namalował „Gwiaździstą noc”?|Vincent van Gogh|Claude Monet|Paul Cézanne|Edvard Munch
Kto wyreżyserował „Listę Schindlera”?|Steven Spielberg|Roman Polański|Martin Scorsese|Ridley Scott|Część zdjęć kręcono w Krakowie, gdzie działała fabryka Schindlera.
Kto namalował obraz „Bitwa pod Grunwaldem”?|Jan Matejko|Wojciech Kossak|Jacek Malczewski|Józef Chełmoński|Płótno ma prawie 10 metrów szerokości.
W którym mieście działa opera La Scala?|W Mediolanie|W Rzymie|W Wenecji|W Wiedniu
@R
Jaka waluta obowiązuje w Japonii?|Jen|Juan|Won|Ringgit
Ile kart ma pełna talia bez jokerów?|52|48|50|54
W jakim sporcie zasłynął Adam Małysz?|W skokach narciarskich|W biegach narciarskich|W biathlonie|W kolarstwie
Ile minut trwa mecz piłki nożnej bez doliczonego czasu?|90|60|80|100
Z którego kraju pochodzi współczesne sushi?|Z Japonii|Z Chin|Z Korei|Z Tajlandii
Co jest podstawą hummusu?|Ciecierzyca|Soczewica|Fasola|Bakłażan
Ile punktów daje w koszykówce rzut zza łuku?|3|1|2|4
Ile pól ma szachownica?|64|49|81|100
Jaki dystans pokonują maratończycy?|42,195 km|40 km|45,5 km|50 km
Ile liter ma polski alfabet?|32|24|26|30|Liter q, v oraz x nie liczy się do polskiego alfabetu.
`, `
@G
Jaki jest najwyższy szczyt Afryki?|Kilimandżaro|Mount Kenya|Dżabal Tubkal|Góra Stanleya
Które miasto jest stolicą Mongolii?|Ułan Bator|Astana|Taszkent|Biszkek
Które miasto jest stolicą Nowej Zelandii?|Wellington|Auckland|Christchurch|Hamilton
Która cieśnina oddziela Hiszpanię od Maroka?|Gibraltarska|Bosfor|Kaletańska|Dardanele|W najwęższym miejscu ma tylko około 14 kilometrów.
Które jezioro w Polsce ma największą powierzchnię?|Śniardwy|Mamry|Łebsko|Hańcza|Hańcza jest za to najgłębsza.
Które jezioro świata jest najgłębsze?|Bajkał|Tanganika|Wiktorii|Górne|Bajkał ma ponad 1600 metrów głębokości i mieści około jednej piątej ciekłej słodkiej wody z powierzchni Ziemi.
W którym państwie leży Machu Picchu?|W Peru|W Meksyku|W Boliwii|W Ekwadorze
Która góra jest druga pod względem wysokości na świecie?|K2|Kanczendzonga|Lhotse|Makalu|Jako pierwsi zimą weszli na K2 Nepalczycy, w styczniu 2021 roku.
Która wyspa świata jest największa?|Grenlandia|Nowa Gwinea|Borneo|Madagaskar
Które miasto jest stolicą Turcji?|Ankara|Stambuł|Izmir|Antalya
@H
Kto z Leszkiem Cichym zdobył zimą Mount Everest w 1980 roku?|Krzysztof Wielicki|Jerzy Kukuczka|Wojciech Kurtyka|Maciej Berbeka|To było pierwsze zimowe wejście na jakikolwiek ośmiotysięcznik.
W którym roku otwarto mur berliński?|1989|1987|1990|1991
Kto był ostatnim królem Polski?|Stanisław August Poniatowski|August III Sas|Stanisław Leszczyński|Jan III Sobieski
Kto dowodził odsieczą Wiednia w 1683 roku?|Jan III Sobieski|Stefan Batory|Stefan Czarniecki|Zygmunt III Waza
W którym roku wybuchło powstanie listopadowe?|1830|1794|1846|1863
Kto złamał Enigmę z Różyckim i Zygalskim?|Marian Rejewski|Stefan Banach|Hugo Steinhaus|Jan Czochralski
W którym roku zburzono Bastylię?|1789|1776|1799|1815
Który ród rządził renesansową Florencją?|Medyceusze|Habsburgowie|Burbonowie|Tudorowie
Kto pierwszy poleciał w kosmos?|Jurij Gagarin|Neil Armstrong|Alan Shepard|Mirosław Hermaszewski|Lot w 1961 roku trwał niecałe dwie godziny.
Z którym państwem Polska zawarła unię w Krewie w 1385 roku?|Z Litwą|Z Czechami|Z Węgrami|Ze Szwecją
@N
Który pierwiastek ma symbol K?|Potas|Wapń|Krypton|Kobalt
W czym mierzy się opór elektryczny?|W omach|W woltach|W amperach|W watach
Kto wynalazł dynamit?|Alfred Nobel|Thomas Edison|Nikola Tesla|Rudolf Diesel
Która z tych liczb jest pierwsza?|97|87|91|93|91 to 7 razy 13, a 87 i 93 dzielą się przez 3.
W czym mierzy się siłę?|W niutonach|W dżulach|W paskalach|W hercach
Który pierwiastek jest najlżejszy?|Wodór|Hel|Lit|Tlen
Która planeta obraca się wokół osi dłużej, niż okrąża Słońce?|Wenus|Merkury|Mars|Uran|Obrót zajmuje Wenus około 243 ziemskich dni, a obieg Słońca około 225.
Ile wynosi pierwiastek kwadratowy z 225?|15|13|17|25
Kto był drugim człowiekiem na Księżycu?|Buzz Aldrin|Michael Collins|Alan Shepard|John Glenn
Jaki gaz stanowi większość powietrza?|Azot|Tlen|Argon|Dwutlenek węgla|Azot to około 78 procent powietrza, tlen około 21.
@P
Czym zajmuje się mykologia?|Grzybami|Mięśniami|Mrówkami|Mchami
Jaka witamina powstaje w skórze pod wpływem słońca?|D|A|C|K
Kto odkrył penicylinę?|Alexander Fleming|Ludwik Pasteur|Robert Koch|Edward Jenner|Zauważył, że pleśń zahamowała wzrost bakterii w pozostawionej szalce.
Kto na podstawie grochu opisał prawa dziedziczenia?|Gregor Mendel|Karol Darwin|Karol Linneusz|Francis Crick
Ile kości ma zwykle dorosły człowiek?|206|186|226|306|Noworodek ma ich więcej, bo część później się zrasta.
Do jakiej gromady należy aksolotl?|Do płazów|Do gadów|Do ryb|Do ssaków|Aksolotl potrafi odtworzyć utraconą kończynę.
Jaki jest największy narząd człowieka?|Skóra|Wątroba|Płuca|Mózg
Które ssaki potrafią aktywnie latać?|Nietoperze|Polatuchy|Lotokoty|Wiewiórki|Polatuchy i lotokoty tylko szybują.
Jaką grupę krwi ma uniwersalny dawca krwinek czerwonych?|0 Rh−|AB Rh+|A Rh−|B Rh+
Który z tych ssaków składa jaja?|Dziobak|Kangur|Koala|Pancernik|Jaja składają też kolczatki.
@K
Kto napisał „Zbrodnię i karę”?|Fiodor Dostojewski|Lew Tołstoj|Antoni Czechow|Michaił Bułhakow
Kto namalował „Guernicę”?|Pablo Picasso|Salvador Dalí|Joan Miró|Francisco Goya
Kto dostał literacką Nagrodę Nobla w 1996 roku?|Wisława Szymborska|Czesław Miłosz|Olga Tokarczuk|Zbigniew Herbert
Kto napisał „Lalkę”?|Bolesław Prus|Eliza Orzeszkowa|Stefan Żeromski|Henryk Sienkiewicz
Ile symfonii ukończył Ludwig van Beethoven?|9|5|7|12
Kto napisał „Boską komedię”?|Dante Alighieri|Francesco Petrarka|Giovanni Boccaccio|Wergiliusz
Kto skomponował operę „Halka”?|Stanisław Moniuszko|Karol Szymanowski|Fryderyk Chopin|Ignacy Jan Paderewski
Kto napisał „Sto lat samotności”?|Gabriel García Márquez|Mario Vargas Llosa|Julio Cortázar|Jorge Luis Borges
Kto wyreżyserował „Ziemię obiecaną” z 1975 roku?|Andrzej Wajda|Roman Polański|Krzysztof Kieślowski|Krzysztof Zanussi
Kto napisał „Solaris”?|Stanisław Lem|Janusz Zajdel|Jacek Dukaj|Andrzej Sapkowski
@R
Jaki język jest urzędowy w Brazylii?|Portugalski|Hiszpański|Francuski|Angielski
Który filozof napisał „Myślę, więc jestem”?|Kartezjusz|Platon|Immanuel Kant|Blaise Pascal
Czego dotyczy agorafobia?|Otwartych przestrzeni|Pająków|Wysokości|Ciemności
Ilu siatkarzy jednej drużyny jest naraz na boisku?|6|5|7|8
Z mleka jakich zwierząt głównie robi się grecką fetę?|Owiec|Krów|Bawolic|Klaczy
Jak w golfie nazywa się wynik o jedno uderzenie lepszy od par?|Birdie|Bogey|Eagle|Albatros
Z której kuchni pochodzi kimchi?|Z koreańskiej|Z japońskiej|Z wietnamskiej|Z tajskiej
Które słowo czyta się tak samo wspak?|Kajak|Rower|Statek|Narty|Takie słowo to palindrom.
Jaką przyprawę zbiera się z kwiatów krokusa?|Szafran|Kurkumę|Kardamon|Wanilię|Na kilogram szafranu potrzeba ponad stu tysięcy kwiatów.
Ile setów musi wygrać tenisista w męskim finale Wimbledonu?|3|2|4|5
`, `
@G
Które miasto jest stolicą Burkina Faso?|Wagadugu|Bamako|Niamey|Lomé
Które miasto jest stolicą Bhutanu?|Thimphu|Katmandu|Dakka|Male
Które państwo w kontynentalnej Afryce ma najmniejszą powierzchnię?|Gambia|Togo|Lesotho|Dżibuti|Gambia to wąski pas ziemi wzdłuż rzeki, niemal w całości otoczony przez Senegal.
Która rzeka płynie przez Bagdad?|Tygrys|Eufrat|Jordan|Indus
Które miasto jest stolicą Mjanmy?|Naypyidaw|Rangun|Mandalaj|Wientian
Które państwo, licząc terytoria zamorskie, ma najwięcej stref czasowych?|Francja|Rosja|Stany Zjednoczone|Wielka Brytania|Francja ma ich 12, a Rosja 11.
Które niepodległe państwo Ameryki Południowej jest najmniejsze?|Surinam|Urugwaj|Gujana|Ekwador
Która pustynia leży w Chile?|Atakama|Gobi|Namib|Kalahari|To jedno z najsuchszych miejsc na Ziemi.
Które państwo bez dostępu do oceanu jest największe?|Kazachstan|Mongolia|Czad|Boliwia
Jaki jest najwyższy szczyt Kaukazu?|Elbrus|Kazbek|Szchara|Uszba
@H
W którym roku zawarto unię lubelską?|1569|1413|1505|1573
W którym roku Turcy osmańscy zdobyli Konstantynopol?|1453|1204|1389|1492
Gdzie, oprócz Osnabrück, podpisano w 1648 roku pokój westfalski?|W Münsterze|W Augsburgu|W Wiedniu|W Pradze
Który cesarz współwydał edykt mediolański w 313 roku?|Konstantyn Wielki|Dioklecjan|Trajan|Neron
Który statek z wyprawy Magellana opłynął świat?|Victoria|Trinidad|Concepción|San Antonio|Sam Magellan nie wrócił: zginął na Filipinach w 1521 roku.
W którym roku odbyła się bitwa pod Hastings?|1066|1215|1337|1415
Kto był pierwszą żoną Henryka VIII?|Katarzyna Aragońska|Anna Boleyn|Jane Seymour|Katarzyna Howard
W którym roku zaczął się potop szwedzki?|1655|1648|1672|1683
Który faraon kazał wykuć świątynie w Abu Simbel?|Ramzes II|Tutanchamon|Cheops|Echnaton|W latach sześćdziesiątych XX wieku pocięto je na bloki i przeniesiono wyżej, by nie zalał ich Nil.
Pod którym miastem w 1241 roku zginął Henryk Pobożny?|Pod Legnicą|Pod Głogowem|Pod Płowcami|Pod Chmielnikiem
@N
Który pierwiastek ma liczbę atomową 74?|Wolfram|Tantal|Osm|Platyna|Spośród metali ma najwyższą temperaturę topnienia, ponad 3400 stopni Celsjusza.
Który księżyc ma gęstą atmosferę?|Tytan|Europa|Io|Ganimedes
Który niemetal jest cieczą w temperaturze pokojowej?|Brom|Jod|Chlor|Siarka
Do której potęgi trzeba podnieść 2, by otrzymać 1024?|10|8|9|12
W czym mierzy się indukcję magnetyczną?|W teslach|W weberach|W henrach|W faradach
Ile wynosi suma liczb od 1 do 100?|5050|4950|5000|5100|Wystarczy połączyć liczby w 50 par, z których każda daje 101.
Kto odkrył promieniotwórczość uranu?|Henri Becquerel|Maria Skłodowska-Curie|Ernest Rutherford|Wilhelm Röntgen
Ile to jest 17 do kwadratu?|289|269|279|299
Która gwiazda leży najbliżej Słońca?|Proxima Centauri|Syriusz|Wega|Betelgeza|Jej światło leci do nas ponad cztery lata.
Który pierwiastek ma symbol Sn?|Cyna|Antymon|Srebro|Ołów
@P
Która kość człowieka jest najmniejsza?|Strzemiączko|Kowadełko|Młoteczek|Kość grochowata
Która skała powstaje z przeobrażenia wapienia?|Marmur|Granit|Bazalt|Gnejs
Które zwierzę robi kupy w kształcie sześcianów?|Wombat|Koala|Kangur|Dziobak
Który hormon pomaga regulować rytm snu?|Melatonina|Insulina|Tyroksyna|Adrenalina
Ile kręgów szyjnych ma żyrafa?|7|14|21|30|Tyle samo co człowiek, tylko każdy jest znacznie dłuższy.
Która część komórki wytwarza większość energii?|Mitochondrium|Rybosom|Jądro|Wakuola
Jaka jest największa żyjąca jaszczurka?|Waran z Komodo|Legwan zielony|Heloderma arizońska|Agama kołnierzasta
Który nerw człowieka jest najgrubszy?|Kulszowy|Błędny|Twarzowy|Promieniowy
Jaki metal sprawia, że krew ośmiornicy jest niebieskawa?|Miedź|Żelazo|Cynk|Magnez
Która skała potrafi unosić się na wodzie?|Pumeks|Obsydian|Łupek|Kwarcyt|To zastygła piana wulkaniczna, pełna pęcherzyków gazu.
@K
Kto napisał „Ulissesa”?|James Joyce|Samuel Beckett|Oscar Wilde|Marcel Proust
Kto namalował „Straż nocną”?|Rembrandt|Johannes Vermeer|Peter Paul Rubens|Frans Hals
Kto wyreżyserował „Siódmą pieczęć”?|Ingmar Bergman|Federico Fellini|Andriej Tarkowski|Carl Theodor Dreyer
Kto skomponował operę „Król Roger”?|Karol Szymanowski|Stanisław Moniuszko|Witold Lutosławski|Krzysztof Penderecki
Kto namalował „Narodziny Wenus”?|Sandro Botticelli|Tycjan|Caravaggio|Giotto
Kto napisał „Mistrza i Małgorzatę”?|Michaił Bułhakow|Borys Pasternak|Nikołaj Gogol|Iwan Turgieniew
Kto skomponował cykl „Pierścień Nibelunga”?|Richard Wagner|Johannes Brahms|Franz Schubert|Gustav Mahler
Który architekt stoi za projektem barcelońskiej Sagrada Família?|Antoni Gaudí|Le Corbusier|Oscar Niemeyer|Santiago Calatrava
Kto namalował „Szał uniesień”?|Władysław Podkowiński|Jacek Malczewski|Stanisław Wyspiański|Józef Chełmoński|Malarz sam pociął płótno nożem jeszcze w czasie wystawy. Później je odrestaurowano.
Kto napisał „Ferdydurke”?|Witold Gombrowicz|Bruno Schulz|Stanisław Ignacy Witkiewicz|Czesław Miłosz
@R
Jaka waluta obowiązuje w Wietnamie?|Dong|Kip|Baht|Riel
Kto pierwszy zdobył wszystkie ośmiotysięczniki?|Reinhold Messner|Jerzy Kukuczka|Edmund Hillary|Erhard Loretan|Jerzy Kukuczka był drugi, w 1987 roku.
Ile jest powszechnie uznanych ośmiotysięczników?|14|8|10|17
Kto wygrał pierwsze piłkarskie mistrzostwa świata w 1930 roku?|Urugwaj|Argentyna|Brazylia|Włochy
Ile punktów w snookerze jest warta czarna bila?|7|5|6|8
Czym zajmuje się weksylologia?|Flagami|Monetami|Mapami|Pieczęciami
Z jakiego języka wzięło się słowo „robot”?|Z czeskiego|Z niemieckiego|Z angielskiego|Z rosyjskiego|Spopularyzował je Karel Čapek w dramacie „R.U.R.”.
Jaki jest najwyższy stopień zawodnika sumo?|Yokozuna|Ozeki|Sekiwake|Komusubi
W którym roku odbyły się pierwsze nowożytne igrzyska olimpijskie?|1896|1892|1900|1904
Z którym miastem wiąże się powstanie pizzy margherita?|Z Neapolem|Z Rzymem|Z Palermo|Z Bolonią
`];
  const QUESTIONS = RAW.map(t => {
    let cat = 'R'; const out = [];
    for (const l of t.trim().split('\n')) {
      if (l[0] === '@') { cat = l[1]; continue; }
      const p = l.split('|');
      out.push({ cat, q: p[0], a: p.slice(1, 5), fact: p[5] || '' }); // a[0] jest poprawna, kolejność miesza gra
    }
    return out;
  });
  const mix = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Rozwidlenie: dwa pytania z różnych kategorii, zdjęte z początku kolejki
  const fork = (order, tier) => {
    const a = order.shift(), j = Math.max(0, order.findIndex(i => QUESTIONS[tier][i].cat !== QUESTIONS[tier][a].cat));
    return [a, order.splice(j, 1)[0]];
  };
  const make = (tier, i, r) => {
    const raw = QUESTIONS[tier][i], a = mix(raw.a, r);
    return { q: raw.q, a, ok: a.indexOf(raw.a[0]), cat: raw.cat, fact: raw.fact, id: tier * 1000 + i };
  };
  // Pogoda na 12 etapów; pierwszy jest zawsze spokojny
  const forecast = r => {
    const w = Array(12).fill(null), days = mix([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], r);
    ['sun', 'storm', 'wind', 'chest', mix(['sun', 'storm', 'chest'], r)[0]].forEach((k, i) => { w[days[i]] = k; });
    return w;
  };
  const seconds = w => w ? RULES.WEATHER[w].s : RULES.SECONDS;
  const campBelow = lv => Math.max(...RULES.CAMPS.filter(c => c <= lv));
  const botVotes = (q, tier, hidden) => {
    const v = [0, 0, 0, 0], wrong = [0, 1, 2, 3].filter(i => i !== q.ok && !hidden.includes(i));
    for (let i = 0; i < 10; i++) v[Math.random() < [.85, .7, .5, .35][tier] ? q.ok : wrong[Math.floor(Math.random() * wrong.length)]]++;
    return v;
  };
  // Skrzynia: oddaje pierwszy zużyty sprzęt i zwraca jego nazwę
  const openChest = gear => { const g = ['rope', 'radio', 'swap'].find(k => !gear[k]); if (g) gear[g] = true; return g || null; };
  const api = { RULES, QUESTIONS, mix, fork, make, forecast, seconds, campBelow, botVotes, openChest };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.WYPRAWA = api;
})(typeof self !== 'undefined' ? self : this);
