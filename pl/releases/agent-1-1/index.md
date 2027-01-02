# Skribly Agent 1.1

> Skribly Agent 1.1: pierwsze publiczne wydanie, z kodem na GitHubie, pobieraniem i samodzielnymi aktualizacjami z publicznego repozytorium, oraz to, co raz robi instalacja 1.0.x.

Skribly Agent 1.1 to pierwsze wydanie z publicznego repozytorium [skribly/agent](https://github.com/skribly/agent). Kod jest otwarty na licencji MIT, instalatory są w jego [GitHub Releases](https://github.com/skribly/agent/releases), a aplikacja aktualizuje się stamtąd sama, bez tokenu i bez konta.

| | |
| --- | --- |
| Wersja | 1.1.0 |
| Data wydania | 5 grudnia 2026 r. |
| Wcześniej | 1.0.37 |
| Systemy | macOS 12 lub nowszy (Apple silicon i Intel), Windows 10 i 11 (x64 i ARM64), Linux x64 |
| Pobieranie | [agent.skribly.pl/download](https://agent.skribly.pl/download/) |
| Licencja | MIT |

## Dodane

- **Rozbuduj agenta**: wtyczki z własnym kodem, każda przeglądana przed uruchomieniem, z uprawnieniami zaznaczanymi pojedynczo, historią z przywracaniem i piaskownicą. Zobacz [Rozbuduj agenta](/pl/agent/extend/).
- **Ustawienia wszystkiego, co było zapisane w kodzie**, każde z wartością domyślną i przyciskiem przywracania, przenoszone przez sekcję ustawień eksportowanego archiwum.
- **Podpowiedzi promptów** podczas pisania do agenta; po `/` lista pokazuje skille agent-skills zainstalowane w projekcie.
- **Skille w tym projekcie**: skille otwartego obszaru roboczego z ich stosami, kosztem w tokenach i przełącznikiem na projekt.
- **Skrzynka uwagi**: jedna lista „Czeka na Ciebie” dla agentów i zadań.
- **Etykiety** w wyglądzie kitu na zadaniach, elementach planu i potokach.
- **Wydania testowe (beta)** w Ustawienia → Aktualizacje, domyślnie wyłączone.
- **O aplikacji i autorach**: pięciu współautorów oraz licencje każdej biblioteki, którą zawiera aplikacja.
- Zadania: edycja własnego zadania po starcie, archiwizacja i przywracanie zakończonych zadań oraz zadanie, które kończy się samo, gdy jego gałąź zostanie scalona.

## Zmienione

- Aplikacja czyta aktualizacje z GitHub Releases repozytorium `skribly/agent`, czyli repozytorium własnego kodu, na każdym systemie.
- Dołączony `@skribly/core` to wydanie 0.3.0, a interfejs jest zbudowany na wspólnym kicie `@skribly/ui`.
- Pliki społeczności dla współtwórców: jak wchodzi zmiana, wspierane wersje i kodeks postępowania.

## Aktualizacja z 1.0.x

Skribly Agent 1.0.x czyta aktualizacje z dawnego miejsca i sam nie znajdzie wersji 1.1. Zainstaluj 1.1 raz ręcznie ze [strony pobierania](https://agent.skribly.pl/download/); Twoje dane zostaną, a każda kolejna wersja przyjdzie już sama. Token GitHuba zapisany przez 1.0.x do aktualizacji zostanie usunięty z magazynu sekretów aplikacji przy pierwszym starcie.

Instalatory nie są podpisane. macOS zapyta raz przy pierwszym uruchomieniu, a Windows może pokazać SmartScreen; [Instalacja](/pl/agent/install/) mówi, co kliknąć.

Każdą zmianę wydania wymienia [Lista zmian](/pl/changelog/).
