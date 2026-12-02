# Wytwórnia Zieleni

Koncepcja strony pracowni projektowania ogrodów.

Podgląd: https://jakubskrzypiec.github.io/wytworniazieleni/

## Uruchomienie lokalne

Strona nie wymaga budowania ani instalacji zależności. Uruchom dowolny serwer statyczny w katalogu repozytorium, np. `npx serve .`.

## Pliki

- `index.html`: sekcje i treści strony.
- `refinement.css`: aktualne zmiany wyglądu, typografia i animacje.
- `brand.css` oraz pozostałe arkusze CSS: bazowy układ i kolorystyka.
- `script.js`: nawigacja, animacje ogrodowe i automatyczna karuzela.
- `assets/`: grafiki, sygnet, ilustracje poradników i lokalne fonty Jost.

## Stan koncepcji

Tekst sekcji „O mnie” znajduje się po lewej, a po prawej pozostawiono miejsce na zdjęcie. Portfolio zawiera pięć pustych kwadratowych kafelków w automatycznej pętli. Najechanie lub fokus pokazuje logo i zatrzymuje ruch. Przycisk pod karuzelą pozwala zatrzymać lub wznowić przewijanie.

Hero i cztery przerywniki są wygenerowanymi koncepcjami ogrodów, a nie realizacjami pracowni. Przerywniki mają białe napisy w rozmiarze nagłówków sekcji, ruchome cienie i nieliczne opadające liście. Oświetlenie w hero i ostatnim przerywniku subtelnie pulsuje. Efekty pauzują poza ekranem i respektują `prefers-reduced-motion`.

Formularz jest pokazowy i nie wysyła wiadomości. Telefon, e-mail i profile społecznościowe prowadzą do rzeczywistych adresów pracowni.

Paleta: głęboka zieleń `#263D35`, krem `#F3EDE2`, terakota `#B76E50`. Teksty są czarne albo białe. Jost jest wizualnie dobranym odpowiednikiem kroju z materiału referencyjnego. Licencja fontu: `assets/fonts/OFL.txt`.

## Źródła

Układ na podstawie udostępnionej strony i repozytorium: https://github.com/jakubskrzypiec/justynabochniak.

Treści oferty i dane pracowni na podstawie:

- https://wytwornia-zieleni.pl/
- https://wytwornia-zieleni.pl/pracownia-architektury-krajobrazu
- https://wytwornia-zieleni.pl/projekt-ogrodu
- https://wytwornia-zieleni.pl/realizacje-ogrodow
- https://wytwornia-zieleni.pl/poradnik-ogrodniczy
