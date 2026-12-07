# Klub gier planszowych

Prosta, responsywna strona prezentująca kategorie i kolekcję gier planszowych klubu.
Do stylowania wykorzystano Bootstrap 5.

## Uruchomienie

W folderze projektu zainstaluj zależności:

```bash
npm install
```

Następnie:

```bash
npm start
```

Następnie otwórz plik `index.html` w przeglądarce.

## Struktura projektu

```text
mb08-klub-gier/
├── docs/
│   └── zrzuty/       # Zrzuty strony w różnych szerokościach
├── index.html        # Strona projektu
├── package.json      # Zależności projektu
└── README.md
```

## Użyte klasy

| Element | Klasy | Po co |
|---|---|---|
| Nagłówek i stopka | `bg-dark text-white py-5` | Ciemne tło, biały tekst i odstępy. |
| Główny kontener | `container my-5` | Ogranicza szerokość treści i dodaje odstępy pionowe. |
| Układ strony | `col-12 col-lg-3` i `col-12 col-lg-9` | Na małych ekranach sekcje zajmują całą szerokość, a od `lg` układają się obok siebie. |
| Siatka gier | `row g-3` | Układa kafelki w wierszach i dodaje między nimi odstępy. |
| Kafelki gier | `border rounded p-3 h-100 bg-body-tertiary` | Nadaje kafelkom obramowanie, zaokrąglenie, odstępy i jasne tło. |
| Nazwy gier | `h5` | Dopasowuje wygląd nagłówka do mniejszego poziomu. |

## Zrzuty ekranu

**Szeroki ekran**

![Widok strony na szerokim ekranie](docs/zrzuty/szeroki.png)

**Średni ekran**

![Widok strony na średnim ekranie](docs/zrzuty/sredni.png)

**Wąski ekran**

![Widok strony na wąskim ekranie](docs/zrzuty/waski.png)

## Autor

Hubert Lebioda 4p1T
