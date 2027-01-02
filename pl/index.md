# Dokumentacja Skribly

> Jak zainstalować i używać Skribly Agent, agent-skills oraz Skribly Tracker i jak wspólne pakiety Core i UI je łączą.

export const tools = [
	{
		title: 'Skribly Agent',
		product: 'agent',
		href: '/pl/agent/',
		text: 'Aplikacja na macOS, Windows i Linux, która uruchamia obok siebie Claude Code, Codex, Cursor Agent, Gemini CLI i jedenastu kolejnych agentów, a w jednym oknie daje zadania z trackera, git, potoki, skille, audyty i przeglądarkę podglądu.',
	},
	{
		title: 'agent-skills',
		product: 'skills',
		href: '/pl/skills/',
		text: 'Przenośne skille, które prowadzą agenta programującego od zgłoszenia w trackerze do przejrzanego i przetestowanego commita, z jednym instalatorem dla 15 agentów i bez zależności w czasie działania.',
	},
	{
		title: 'Skribly Tracker',
		product: 'tracker',
		href: '/pl/tracker/',
		text: 'Tracker zgłoszeń w przeglądarce: projekty, zgłoszenia z kluczami takimi jak AGENT-12, tablice Kanban, komentarze, rejestry czasu, podpisane webhooki i REST API zaprojektowane dla agentów.',
	},
	{
		title: 'Core',
		iconName: 'app.core',
		href: '/pl/core/',
		text: '@skribly/core zawiera wspólne kontrakty, klienta Trackera i podpisywanie webhooków.',
	},
	{
		title: 'UI',
		product: 'ui',
		href: '/pl/ui/',
		text: '@skribly/ui zawiera tokeny projektowe, komponenty i site kit, dzięki którym każda aplikacja i każda witryna Skribly wygląda tak samo. Każdy komponent działa na żywo pod ui.skribly.pl.',
	},
];

<div class="sk-docs-intro">

Skribly to prywatny, niekomercyjny projekt pięciu współautorów z Rzeszowa, teraz open source. Łączy tracker zgłoszeń, środowisko na komputer dla agentów programujących AI i wspólną bibliotekę skilli dla agentów w jeden przepływ pracy. Każde narzędzie działa też samodzielnie.

:::note[Status]
Skribly Agent i agent-skills są publiczne pod adresami [github.com/skribly/agent](https://github.com/skribly/agent) i [github.com/skribly/agent-skills](https://github.com/skribly/agent-skills); pozostałe repozytoria produktów są na razie prywatne i będą otwierane stopniowo. Strony opisujące elementy, które nie zostały jeszcze zbudowane, oznaczamy jako **planowane**.
:::

</div>

## Narzędzia

<div class="not-content sk-docs-tools">
	<FeatureGrid columns={2} label="Narzędzia" items={tools} />
</div>

<Band pattern="dots" product="docs" labelledby="zobacz-w-dzialaniu">

<h2 id="zobacz-w-dzialaniu">Zobacz w działaniu</h2>

Krótkie nagrania tej witryny z napisami. Odtwarzają się, gdy są widoczne na ekranie, i zatrzymują się, gdy wyłączysz animacje.

<div class="not-content sk-docs-clips">
	<Clip id="docs-search" />
	<Clip id="docs-navigation" />
</div>

</Band>

## Co dalej

<CardGrid>
	<LinkCard title="Pierwsze kroki" description="Zainstaluj narzędzia i przejdź od zadania do pierwszego commita utworzonego z pomocą agenta." href="/pl/getting-started/" />
	<LinkCard title="REST API Trackera" description="Osobiste tokeny dostępu, endpointy i wygenerowana dokumentacja OpenAPI." href="/pl/tracker/rest-api/" />
	<LinkCard title="Katalog skilli" description="Każdy skill, jego działanie i sytuacje, w których warto go użyć." href="/pl/skills/catalog/" />
	<LinkCard title="Skróty klawiszowe" description="Prefiks Ctrl+B, paleta poleceń i wszystkie skróty widoków w Skribly Agent." href="/pl/agent/shortcuts/" />
</CardGrid>
