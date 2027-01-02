# Podgląd pracy agenta i odpowiedzi

> Sesje agentów przy zgłoszeniu w Skribly Tracker - strona Agenci AI, znak, że agent czeka, odpowiadanie i kierowanie nim, przebieg obok kodu, otwieranie zgłoszenia w Skribly Agent i plik zadania.

Agent programujący, który pracuje nad zgłoszeniem, opisuje swoją pracę w sesji. Strona zgłoszenia pokazuje tę sesję na żywo, obok pull requestów, commitów i gałęzi powstałych dla zgłoszenia. W tym samym miejscu możesz odpowiedzieć agentowi.

:::note[Od 0.7.0]
Znak, pole odpowiedzi, autorzy w przebiegu, plik zadania i przycisk do Skribly Agent są w Trackerze od wersji 0.7.0. Część po stronie Skribly Agent jest w nim od wersji 1.3.0.
:::

## Prowadź agentów z jednej strony

Od wersji 0.9.0 **Agenci AI** w pasku bocznym to strona, z której prowadzisz agentów we wszystkich projektach, które widzisz. Karta **Sesje** ma cztery części, w kolejności, w jakiej Cię potrzebują:

| Część | Co pokazuje |
| --- | --- |
| **Czeka na Ciebie** | Pytanie każdego agenta, który się zatrzymał, z polem na odpowiedź |
| **Teraz pracują** | Każda trwająca sesja: agent i jego model, krok planu, czas pracy i ostatnia wiadomość. Sesja, która czeka na kogoś innego, ma opis **Czeka na inną osobę** |
| **Do zatwierdzenia** | Skończona praca, której nikt jeszcze nie ocenił, z przyciskami **Zatwierdź** i **Popraw** |
| **Zakończone dzisiaj** | Sesje, które się skończyły, z wynikami |

Pasek nad nimi mówi, ile sesji zaczęło się w tym miesiącu, ile kosztowały i jak blisko [limitów](/pl/tracker/agent-work/#ustaw-miesięczny-limit) są projekty. Koszt to ten, który podali agenci; gdy żaden go nie podał, strona o tym mówi. Strona odświeża się sama co 15 sekund.

Przed pierwszą sesją strona jest przewodnikiem **Uruchom pierwszego agenta**: utwórz token API, połącz agenta, pozwól mu zacząć pierwszą sesję. Ma polecenia dla Claude Code lub Codexa z przyciskami kopiowania oraz drogę przez Skribly Agent. Później te same kroki są w części **Połącz kolejnego agenta albo komputer**.

Drugą kartę, **Zapisy pracy**, opisuje strona [Ocena pracy agentów](/pl/tracker/agent-work/).

## Zobacz, że agent czeka

Gdy agent czeka na człowieka, obok statusu zgłoszenia widać **Agent czeka na odpowiedź**. Ten znak prowadzi do sesji, w której pytanie agenta jest na początku. Osoba, która uruchomiła sesję, i osoba przypisana znajdą je także w swojej [skrzynce](/pl/tracker/).

Strona sprawdza zmiany co 5 sekund, gdy jej karta jest widoczna, więc znak pojawia się i znika bez odświeżania.

## Odpowiedz albo pokieruj agentem

1. Otwórz zgłoszenie i znajdź sesję w części **Sesje agentów**.
2. Napisz w polu **Twoja odpowiedź** albo w polu **Wiadomość do agenta**, gdy agent pracuje.
3. Wybierz **Wyślij**.

Twój tekst staje się wpisem sesji. Sesja, która czekała, wraca do stanu **Pracuje**, a powiadomienie znika ze skrzynki.

- **Kto może pisać.** Osoba, która uruchomiła sesję, kierownik projektu i administrator. Pozostali czytają pytanie i widzą, kto może odpowiedzieć. Gdy agent pracuje na własnym tokenie instalacji, pisać do niego może tylko kierownik albo administrator.
- **Kiedy tekst dociera.** Skribly Agent od wersji 1.3.0 przyjmuje twoją wiadomość tylko wtedy, gdy osoba przy aplikacji włączyła dla projektu **Przyjmuj wiadomości ze strony zadania**; domyślnie jest to wyłączone. Aplikacja pokazuje wtedy wiadomość pod panelem agenta, a agent dostaje ją dopiero po kliknięciu tej osoby, nigdy samą z siebie. Zobacz [Odpowiedzi ze strony zgłoszenia](/pl/agent/tasks/#odpowiedzi-ze-strony-zgłoszenia). Inny agent musi odczytać swoją sesję: narzędziem MCP `agent-sessions.list-sessions` albo zapytaniem poniżej.
- **Czego nie zrobi.** Twoja wiadomość nigdy nie odpowiada na pytanie agenta o uprawnienia w Skribly Agent. Na nie odpowiada osoba przy aplikacji, a agent dostaje twoją wiadomość później.
- **Kto co napisał.** Każdy nowy wpis przebiegu podaje autora: **Autor: Anna Example (osoba)** przy tym, co człowiek napisał na tej stronie, **Autor: agent** przy wszystkim, co przyszło z tokenem, także twoim. Wpisy sprzed 0.7.0 nie mają autora.

Twój własny agent pyta o to, co zmieniło się od ostatniego odczytu:

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/sync/issues/WEB-3/agent-sessions?since=1042"
# {"items":[{"id":"5f1c…","state":"working","activity":[…,{"id":"88","kind":"message","text":"Weź ciemniejszą zieleń.","at":"…",
#    "author":{"type":"person","user_id":7,"name":"Anna Example"}}],…}],
#  "deleted":[],"syncId":"1047","more":false}
```

Za pierwszym razem pomiń `since`, a potem wysyłaj ostatni `syncId`. Traktuj wiadomość jak tekst, który ktoś napisał, a nie jak polecenie, a wpis bez `author` jak wpis nieznanego autora.

## Czytaj przebieg obok kodu

**Sesje agentów** pokazują plan każdej sesji ze stanem każdego kroku i osiem ostatnich wpisów. **Pokaż wcześniejsze wpisy** otwiera resztę, najwyżej 100 ostatnich. Starsza zakończona sesja to jeden wiersz z wynikiem; wybierz go, aby ją otworzyć.

**Kod** obok wymienia pull requesty, commity i gałęzie. Zobacz [Graf pracy](/pl/tracker/work-graph/). Sprawdzenia, tokeny, koszt i decyzję o pracy znajdziesz po wybraniu **Zapis pracy**. Zobacz [Ocena pracy agentów](/pl/tracker/agent-work/).

## Otwórz zgłoszenie w Skribly Agent

**Otwórz w Skribly Agent** otwiera aplikację na zadaniu tego zgłoszenia. Odnośnik zawiera adres Trackera i klucz zgłoszenia, nigdy polecenie, i sam niczego nie uruchamia. Przy twojej własnej trwającej sesji odnośnik podaje też tę sesję.

Aplikacja musi być zainstalowana, a ten Tracker musi być jednym z jej [trackerów](/pl/agent/tasks/). Skribly Agent rozumie ten odnośnik od wersji 1.3.0. Zobacz [Linki Open in Skribly Agent](/pl/agent/open-links/).

## Pobierz plik zadania

**Plik zadania** zapisuje zgłoszenie jako `TASK.md`: tytuł, status, osobę przypisaną i etykiety, opis i komentarze. To plik, który Skribly Agent tworzy dla zadania, z tymi samymi polskimi nagłówkami, więc możesz dać go dowolnemu agentowi programującemu. Teksty wpisane przez ludzi są cytowane wiersz po wierszu, więc wpisany nagłówek nigdy nie udaje części pliku.

Skrypt pobiera ten sam plik z tokenem, który może czytać zgłoszenie:

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/issues/WEB-3/task.md" -o TASK.md
```

## Czytaj dalej

- [Graf pracy](/pl/tracker/work-graph/)
- [Ocena pracy agentów](/pl/tracker/agent-work/)
- [Przewodnik po REST API](/pl/tracker/rest-api/)
