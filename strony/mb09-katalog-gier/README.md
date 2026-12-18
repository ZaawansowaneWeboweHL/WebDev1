# Katalog gier planszowych

Prosta strona prezentująca kolekcję gier planszowych klubu. Zawiera listę gier, kategorie oraz okno ze szczegółami wybranej gry.

## Uruchomienie

W katalogu projektu wykonaj:

```bash
npm install
npm start
```

Strona będzie dostępna pod adresem [http://localhost:3000](http://localhost:3000). Pakiety są instalowane lokalnie i nie są częścią repozytorium.

## Struktura projektu

- `serwer.js` – serwer Express udostępniający stronę i pliki Bootstrap.
- `public/index.html` – struktura strony i zawartość katalogu.
- `public/skrypt.js` – uzupełnianie okna szczegółów danymi gry.
- `docs/` – zrzuty ekranu.
- `package.json` – zależności i polecenie uruchamiające serwer.

## Interfejs

| Element strony | Komponent | Klasy |
| --- | --- | --- |
| Menu u góry | Navbar | `navbar navbar-expand-lg` |
| Komunikat o liczbie gier | Alert | `alert alert-info alert-dismissible` |
| Lista kategorii | List group | `list-group` |
| Karta gry | Card | `card h-100` |
| Okno ze szczegółami gry | Modal | `modal fade` |
| Etykiety kategorii i promocji | Badge | `badge text-bg-secondary`, `badge text-bg-danger` |

Kliknięcie przycisku „Szczegóły” otwiera okno Bootstrap Modal. Nazwa i opis gry są odczytywane z atrybutów `data-nazwa` i `data-opis` wybranego przycisku, a następnie wyświetlane w tytule i treści okna. Modal można zamknąć przyciskiem „Zamknij” lub ikoną zamykania.

## Zrzuty ekranu

Widok katalogu na szerokim ekranie:

![Katalog gier na szerokim ekranie](docs/szeroki.png)

Widok strony na wąskim ekranie:

![Katalog gier na wąskim ekranie](docs/menu.png)

Okno ze szczegółami gry:

![Okno ze szczegółami gry](docs/okno.png)

## Autor

Hubert
