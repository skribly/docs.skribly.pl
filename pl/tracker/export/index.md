# Eksport i import

> Wyeksportuj dane organizacji ze Skribly Trackera do JSON Lines ze zweryfikowanymi sumami SHA-256 załączników i odtwórz je w pustej instancji.

Skribly Tracker eksportuje wszystkie tabele jednej organizacji do archiwum JSON Lines (`.jsonl`) za pomocą `@skribly/core/export` i pozwala odtworzyć je w czystej, pustej instancji.

## Eksport organizacji

```sh
npm run export -- --org <uuid-organizacji> --out ./backup/org.jsonl
```

Polecenie zapisuje:

- `./backup/org.jsonl` — jeden zwalidowany obiekt JSON w linii: nagłówek `meta`, wiersze wszystkich tabel organizacji w kolejności kluczy obcych oraz wpisy `attachment` z sumą kontrolną SHA-256 dla każdego pliku.
- `./backup/org.jsonl.attachments/` — kopie plików załączników organizacji z `TRACKER_STORAGE_PATH` (tworzony, gdy istnieje co najmniej jeden plik załącznika).

### Wpisy czasu pracy

Tabela `time.time_entries` jest domyślnie pomijana, o czym informują metadane archiwum oraz komunikat w terminalu. Dodaj flagę `--include-time`, gdy eksportujesz instancję z włączonym modułem czasu:

```sh
npm run export -- --org <uuid-organizacji> --out ./backup/org.jsonl --include-time
```

## Import do pustej instancji

Najpierw uruchom migracje na docelowej bazie danych, a następnie zaimportuj archiwum:

```sh
npm run db:migrate
npm run import -- --in ./backup/org.jsonl
```

Zabezpieczenia podczas importu:

- **Tylko pusta instancja** — import odmawia uruchomienia, jeśli w docelowej bazie istnieje już jakakolwiek przestrzeń robocza lub użytkownik.
- **Integralność załączników** — suma kontrolna SHA-256 oraz granice ścieżek każdego pliku są weryfikowane przed zapisem do `TRACKER_STORAGE_PATH`.
- **Odtwarzanie w transakcji** — wiersze są wstawiane w kolejności kluczy obcych w ramach `db.tx(orgId, ...)`, a sekwencje PostgreSQL są przesuwane do `MAX(id)`.

Zaimportowana organizacja zachowuje sesje agentów, powiązania i historię. W wersji 0.6.0 listy, które pytają tylko o zmiany, na przykład sesje agentów na stronie zgłoszenia, są po imporcie puste. Poprawka jest w linii rozwojowej i pojawi się w następnym wydaniu.

## Chroń archiwum

Archiwum zawiera wszystko, co ma organizacja, także skróty haseł i tokenów, otwarte sesje i sekrety webhooków. Trzymaj je tam, gdzie trzymasz kopię bazy danych, i usuń je po imporcie.
