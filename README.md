# Ośmiotysięcznik

Quiz-wspinaczka dla znajomych. Bez kont i bez zależności, wymaga Node.js 18 lub nowszego.

## Gra w jednej sieci Wi-Fi
1. Na komputerze, w tym folderze: `node server.js`
2. Serwer wypisze adres, np. `http://192.168.1.20:3000`. Otwórzcie go na telefonach.
3. Jedna osoba zakłada wyprawę, reszta wpisuje czteroliterowy kod.

Jeśli telefony nie widzą adresu, zezwól programowi Node.js na połączenia w zaporze systemu.

## Gra przez internet
Wrzuć folder na dowolny hosting Node.js. Polecenie startowe: `npm start`. Port jest brany ze zmiennej `PORT`.
Uruchamiaj jedną instancję: wyprawy są trzymane w pamięci i znikają po restarcie.

## Zmiany
- Pytania: `public/questions.js`, format `pytanie|poprawna|błędna|błędna|błędna`, minimum 24 na poziom.
- Czas, wysokości, obozy i limit graczy: obiekt `RULES` w tym samym pliku.
