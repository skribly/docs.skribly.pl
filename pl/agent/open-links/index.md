# Linki „Otwórz w Skribly Agent”

> Otwórz zadanie w Skribly Agent ze strony trackera, czatu albo skryptu linkiem skribly://open i sprawdź, które linki aplikacja przyjmuje, a które odrzuca.

Link w postaci `skribly://open` otwiera Skribly Agent na widoku **Zadania** przy zadaniu, które wskazuje. Taki link może być na stronie trackera, w wiadomości na czacie, w notatce albo w skrypcie. Link tylko pokazuje zadanie: nigdy nie uruchamia agenta, nie wykonuje polecenia i niczego nie pobiera.

## Format linku

```text
skribly://open?tracker=<host>&issue=<KEY>
skribly://open?tracker=<host>&issue=<KEY>&session=<id>
```

| Część | Znaczenie |
| --- | --- |
| `tracker` | Host jednego z Twoich kont trackera, na przykład `tracker.example.com`. Aplikacja porównuje go z adresami w **Ustawienia → Trackery zadań**. |
| `issue` | Klucz zadania: litery, cyfry albo `_`, myślnik i liczba, na przykład `ABC-123`. Aplikacja zamienia go na wielkie litery. |
| `session` | Opcjonalnie. Litery, cyfry, `_` i `-`, do 64 znaków. Powiadomienie pokazuje go obok klucza. |

Starsze formy `skribly://task/<KEY>` i `skryba://task/<KEY>` nadal działają. Nie mają hosta trackera, więc aplikacja szuka klucza tylko wśród Twoich lokalnych zadań.

## Co się dzieje po otwarciu linku

1. Jeśli zadanie jest w jednym z Twoich projektów, aplikacja przełącza się na ten projekt, otwiera **Zadania** i pokazuje **Otwarto zadanie ABC-123 z linku.**
2. Jeśli żadnego projektu jeszcze nie ma tego zadania, aplikacja otwiera **Zadania** i pokazuje **Zadania ABC-123 nie ma w żadnym projekcie. Pobierz je z trackera w widoku Zadania.**
3. Jeśli link jest nieprawidłowy albo jego host trackera nie należy do Twoich kont trackera, aplikacja pokazuje **Odrzucono link Skribly Agent: nieprawidłowy format lub nieznany host trackera.** i zostaje tam, gdzie była.

## Które linki aplikacja odrzuca

Aplikacja odrzuca link, który:

- używa innego schematu niż `skribly` albo `skryba`,
- ma nazwę użytkownika, hasło, port albo fragment `#`,
- ma ścieżkę po `open` albo parametr inny niż `tracker`, `issue` i `session`,
- nie ma `tracker` albo `issue` lub ma klucz albo host niezgodny z formatem powyżej,
- jest dłuższy niż 200 znaków albo zawiera wartość `javascript:`.

<Aside type="note">
Link może nieść tylko host trackera, klucz zadania i opcjonalny identyfikator sesji. Nie ma w nim miejsca na ścieżkę, polecenie ani prompt, więc strona internetowa nie może przez niego zmusić aplikacji do wykonania czegokolwiek.
</Aside>

## Gdzie system przekazuje link

- **macOS:** aplikacja rejestruje `skribly://` i `skryba://` przy starcie, więc link otwiera aplikację, nawet gdy była zamknięta.
- **Windows i Linux:** link uruchamia aplikację z linkiem jako argumentem. Gdy aplikacja jest już otwarta, link trafia do działającego okna.
