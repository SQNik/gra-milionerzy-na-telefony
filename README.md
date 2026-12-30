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

## Darmowy hosting na Render
[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/SQNik/gra-milionerzy-na-telefony)

Kliknij przycisk, zaloguj się i zatwierdź. Ustawienia są w `render.yaml`. W darmowym planie serwer zasypia po przerwie, więc pierwsze wejście może potrwać około minuty.

## Co jest w grze
- 241 pytań w sześciu kategoriach, część z ciekawostką po odpowiedzi
- rozwidlenia: przed każdym pytaniem wybór jednej z dwóch kategorii
- pogoda i skrzynie, sześć postaci, odznaki, kronika i szlak dnia
- tryb na żywo: głosowanie nad szlakiem, okrzyki, kod QR do dołączania

`public/qrcode.js` to biblioteka qrcode-generator 1.4.4, autor Kazuhiko Arase, licencja MIT.

## Zmiany
- Pytania: `public/questions.js`, format `pytanie|poprawna|błędna|błędna|błędna|ciekawostka`, kategorię ustawia wiersz `@G`, `@H`, `@N`, `@P`, `@K` lub `@R`. Po zmianach uruchom `npm test`.
- Czas, wysokości, obozy i limit graczy: obiekt `RULES` w tym samym pliku.
