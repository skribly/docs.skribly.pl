# Praca agentów

> Zobacz, co agenci zrobili jednego dnia, prześledź sesję na osi czasu z wiadomościami, plikami, zgodami i commitami albo porównaj dwie sesje obok siebie.

Widok **Praca agentów** pokazuje, co zrobili agenci: jeden dzień na liście, jedną sesję na osi czasu albo dwie sesje obok siebie. Czyta pliki sesji, które zapisują sami agenci, więc obejmuje też sesje uruchomione poza Skribly Agent. Jest w aplikacji od 1.4.0.

## Otwórz widok

- Wybierz **Praca agentów** w sekcji **Wgląd** paska bocznego albo
- otwórz paletę poleceń (`⌘K`) i wybierz **Praca agentów**.

Aplikacja czyta pliki, gdy otwierasz widok, zmieniasz dzień, naciskasz **Odśwież** albo otwierasz sesję. Nic nie działa według zegara.

## Jeden dzień

Strzałki przechodzą do poprzedniego i następnego dnia, a **Dzisiaj** wraca. Nad listą są sumy dnia: sesje, Twoje wiadomości, zmienione pliki, commity, czas pracy, tokeny i, gdy koszt jest włączony, koszt.

| Grupa | Co w niej jest |
| --- | --- |
| **Czeka na Ciebie** | Otwarty panel, który prosi o decyzję, albo skończona tura, której jeszcze nie widziałeś |
| **Pracuje teraz** | Otwarty panel albo czat w środku tury |
| **Zakończone błędem** | Ostatnia tura skończyła się błędem agenta albo jego usługi |
| **Przerwane w trakcie** | Ostatnia tura nie ma końcowej odpowiedzi: została przerwana albo program zamknięto |
| **Zakończone** | Agent odpowiedział na ostatnią wiadomość |

**Ten projekt** i **Wszystkie projekty** wybierają, czyje sesje są na liście. **Kopiuj podsumowanie** kopiuje dzień jako Markdown, na przykład do notatki dla zespołu albo raportu.

## Oś czasu sesji

Wybierz sesję, żeby zobaczyć swoje wiadomości, pliki zmienione przez agenta, Twoje zgody i odmowy oraz commity zrobione w czasie jego pracy. Każdy rodzaj można ukryć, a wyszukiwanie zawęża listę do słowa. Pod osią jest ostatnia odpowiedź. Otwarta sesja ma **Przejdź do panelu**; każdą inną można wznowić w terminalu.

## Dwie sesje obok siebie

Zaznacz **Porównaj** przy dwóch sesjach, także z dwóch różnych dni. Widzisz agenta, model, stan, czas pracy, tokeny i koszt obu, pliki zmienione przez obie i tylko przez jedną oraz ostatnią odpowiedź każdej z nich.

## Ograniczenia

- Obejmuje Claude Code, Codex i Copilot CLI, sesje z ostatnich 90 dni, najwyżej 500 najnowszych. Pozostali agenci nie mają pliku sesji, który aplikacja czyta.
- Wymaga Twojej zgody dla każdego agenta, o którą pyta raz (**Ustawienia → Prywatność i sieć**), tak jak historia sesji.
- Klucze i tokeny w tekstach są zamaskowane. Nic nie jest zapisywane na dysku ani nigdzie wysyłane.

## Powiązane strony

<CardGrid>
  <LinkCard title="Historia sesji" href="/pl/agent/session-history/" description="Dawne sesje i wznawianie." />
  <LinkCard title="Tablica zużycia" href="/pl/agent/usage/" description="Tokeny na dzień, agenta i projekt." />
  <LinkCard title="Skrzynka uwagi" href="/pl/agent/inbox/" description="Sesje, które czekają na Ciebie." />
</CardGrid>
