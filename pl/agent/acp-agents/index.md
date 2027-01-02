# Agenci przez ACP

> Wybierz agenta z rejestru Agent Client Protocol w Skribly Agent, zainstaluj jego pakiet po potwierdzeniu, uruchom go w panelu obok sesji terminala, odpowiadaj na jego pytania o zgodę i sprawdź, czego ten tryb nie ma.

Agent Client Protocol (ACP) to otwarty sposób rozmowy aplikacji z agentem programującym. Skribly Agent od wersji 1.3.0 potrafi uruchomić w panelu agenta z publicznego rejestru ACP. Rozmowę, plan agenta i jego pytania dostajesz jako tekst i przyciski, a nie jako ekran terminala.

[Obsługiwani agenci](/pl/agent/agents/) tego nie potrzebują. Użyj tego trybu dla agenta, który jest w rejestrze, a nie ma go na tej liście, albo gdy wolisz taki widok.

## Jak uruchomić agenta ACP

<Steps>

1. Naciśnij **Nowa sesja** i wybierz u góry dowolnego zainstalowanego agenta. Ten wybór tylko otwiera formularz; w tym trybie o uruchomionym agencie decyduje rejestr.

2. Wybierz projekt i **Kopię roboczą**. Agent zawsze działa na tym komputerze, także wtedy, gdy wybrana jest inna maszyna.

3. W polu **Tryb** wybierz **ACP**, a potem agenta w polu **Rejestr agentów ACP**. Lista jest pobierana, gdy otworzysz ten tryb.

4. Napisz **Pierwszą wiadomość (opcjonalnie)** i naciśnij **Uruchom**.

</Steps>

Gdy agent nie może wystartować na tym komputerze, formularz mówi to pod listą i pokazuje tekst instalacji z rejestru.

| Rejestr podaje agenta jako | Co musi być na tym komputerze |
| --- | --- |
| Pakiet npm | `npx`, który przychodzi z Node.js. Gdy pakiet nie jest jeszcze zainstalowany, `npx` pobiera go przy starcie |
| Pakiet Pythona | `uvx`, który przychodzi z uv. Gdy pakiet nie jest jeszcze zainstalowany, `uvx` pobiera go przy starcie |
| Program dla Twojego systemu | Sam program, w Twoim `PATH`. Aplikacja nigdy go nie pobiera |

Aplikacja nie ma kroku logowania dla tych agentów. Gdy agent potrzebuje konta albo klucza, zaloguj się najpierw w jego własnym programie.

## Jak zainstalować agenta z rejestru

<Steps>

1. Otwórz **Ustawienia → Rejestr agentów ACP**. Każdy agent ma tam wersję, opis, tekst instalacji i link do repozytorium.

2. Naciśnij **Zainstaluj**. Aplikacja pokazuje dokładne polecenie, `npm install -g` albo `uv tool install` z nazwą pakietu.

3. Przeczytaj polecenie i je potwierdź. Działa ono w terminalu instalacji aplikacji.

</Steps>

Agent podany jako program nie ma przycisku **Zainstaluj**. Pobierz go z jego repozytorium.

<Aside type="caution">
Pakiety pochodzą z rejestru i od ich autorów, a nie od Skribly. Przeczytaj polecenie i zajrzyj do repozytorium, zanim potwierdzisz. Uruchomiony agent działa z Twoimi uprawnieniami w wybranym folderze.
</Aside>

## Praca w panelu

- **Rozmowa.** Twoje wiadomości, odpowiedzi i każde wywołanie narzędzia z jego stanem są w jednej kolumnie. Gdy agent przyśle plan, stoi on obok ze znakiem przy każdym skończonym kroku.
- **Wysyłanie wiadomości.** `Enter` wysyła, `Shift+Enter` zaczyna nowy wiersz. Wiadomość wysłana w trakcie pracy agenta czeka na koniec tury.
- **Odpowiedź na pytanie o zgodę.** Panel mówi, że czeka na Ciebie, a pasek zgody pokazuje odpowiedzi podane przez agenta: raz, zawsze albo nie. Odpowiedź na starsze pytanie jest odrzucana.
- **Klucze.** Pierwsza i każda kolejna wiadomość jest sprawdzana pod kątem kluczy. Gdy aplikacja jakiś znajdzie, nic nie wysyła, dopóki nie zdecydujesz.
- **Własne okno.** Panel można otworzyć we własnym oknie, jak każdą sesję.

## Czego ten tryb nie ma

- Sesja ACP kończy się razem z aplikacją i nie wraca po restarcie. Sesja terminala obsługiwanego agenta wraca.
- Wiadomości to sam tekst: bez załączników i bez obrazów.
- Aplikacja nie daje agentowi serwerów MCP ani własnego dostępu do plików i terminala. Agent używa swoich narzędzi i swoich ustawień.

## Co idzie przez sieć

Aplikacja pobiera listę z `cdn.agentclientprotocol.com`, tylko gdy otworzysz ją w **Ustawieniach** albo w oknie **Nowa sesja**, i nie wysyła tokenu. Gdy włączone jest **Bez połączeń sieciowych aplikacji**, aplikacja nie pobiera listy. Połączenia działającego agenta są jego własne; zobacz [Dane i sieć](/pl/agent/data-and-network/).

## Czytaj dalej

<CardGrid>
  <LinkCard title="Agenci i sesje" href="/pl/agent/sessions/" description="Uruchom terminal albo czat i czytaj stany." />
  <LinkCard title="Obsługiwani agenci" href="/pl/agent/agents/" description="Agenci, których aplikacja znajduje sama." />
</CardGrid>
