# Skribly Extension

> Rozszerzenie przeglądarkowe do lokalnych audytów WCAG 2.2, kontroli DOM SEO i Web Vitals, dwufazowej sondy zgód, ręcznych testów i ujednoliconego eksportu raportów.

Skribly Extension (`skribly/extension`) uruchamia lokalne kontrole dostępności, wydajności, SEO oraz zgód bezpośrednio w przeglądarce — bez wysyłania zawartości strony na zewnętrzne serwery.

:::note[Jeszcze niewydane]
Rozszerzenie powstaje i nie ma go jeszcze w żadnym sklepie z rozszerzeniami. Ta strona opisuje, jak będzie działać.
:::

## Obsługiwane przeglądarki i minimalne uprawnienia

- **Chrome, Edge i Firefox:** jedna baza kodu Manifest V3 (`side_panel` w Chromium, `sidebar_action` w Firefox).
- **Minimalne uprawnienia:** wymagane są wyłącznie `activeTab`, `scripting`, `storage` (oraz `sidePanel` w Chromium). Linter manifestu odrzuca `<all_urls>`, stałe uprawnienia hostów oraz `unsafe-eval`.
- **Opcjonalne uprawnienia:** gdy wybierzesz odczyt szczegółów plików cookie, rozpoczęcie sprawdzania powoduje wyświetlenie prośby o uprawnienie `cookies` i dostęp wyłącznie do sprawdzanej witryny. Po zakończeniu sprawdzania rozszerzenie oddaje uzyskany dostęp. Bez tego dostępu sprawdzanie nadal odczytuje pliki cookie dostępne dla skryptów na stronie.
- **Automatyczna redakcja danych:** adresy URL oraz wycinki HTML są oczyszczane z haseł, wrażliwych parametrów zapytań, wartości pól formularzy, adresów e-mail i tokenów Bearer przed zapisem, eksportem lub wysłaniem do Skribly Trackera.

## Silniki audytu i kontrole ręczne

- **WCAG 2.2 A i AA:** uruchamia niemodyfikowany pakiet `axe-core` wraz ze wspólnymi regułami Skribly (`focus-order`, `focus-visible`, `focus-not-obscured`, `target-size`).
- **Ręczne kontrole z przewodnikiem:** osiem ustrukturyzowanych testów (obsługa samą klawiaturą, link pomijania, widoczny fokus, powiększenie 200% i reflow 320 px, sensowność `alt`, napisy, komunikaty błędów, kolejność odczytu) dostępnych bezpośrednio w panelu bocznym (`pass`, `fail`, `not_applicable`) i dołączanych do eksportu JSON, Markdown i PDF.
- **Wydajność i SEO:** progi Core Web Vitals (`LCP`, `CLS`, `INP`, `TTFB`) oraz kontrole DOM SEO (`<title>`, opis meta, canonical, viewport, `lang`, `<h1>`, indeksowalność) uruchamiane automatycznie podczas audytu z wynikiem 0–100 w panelu bocznym.
- **Pasywna sonda zgód (pre-consent) i wariant dwufazowy:** rejestruje zewnętrzne adresy `<script src>`, wywołania stron trzecich oraz nazwy ciasteczek i kluczy `localStorage`/`sessionStorage` przed zgodą (i po odrzuceniu) z dopasowaniem eTLD+1 — nigdy bez zapisu wartości.

## Raporty, trendy i opcjonalny pomocnik lokalny

- **Jeden eksport:** Markdown, JSON (`AuditReportV1`) oraz widok do druku PDF (HTML) z wersjami silników, priorytetową listą poprawek, kontrolami ręcznymi oraz obowiązkowym zastrzeżeniem na początku i na końcu dokumentu.
- **Trendy na żywo i zgłoszenia do Trackera:** porównuje bieżący audyt z poprzednim dla tego samego URL (`Naprawiono`, `Nowe`, `Regresje`) oraz pozwala utworzyć zredagowane zadanie w Skribly Trackerze bezpośrednio z karty WCAG po jawnym potwierdzeniu.
- **Opcjonalny pomocnik lokalny:** domyślnie wyłączony w Opcjach; po włączeniu łączy się wyłącznie z `localhost` lub `127.0.0.1` na dozwolonym modelu i dodaje przycisk **Wyjaśnij lokalnie** na kartach WCAG, wysyłający wyłącznie zredagowane znalezisko.
