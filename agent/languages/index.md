# Languages

> Choose the interface language of Skribly Agent: twelve languages are built in, Follow the system picks one of them, any other is machine translated online, and you can translate the Agent yourself.

Skribly Agent ships with twelve interface languages that work offline and send nothing anywhere: Polish, English, German, Spanish, French, Italian, Brazilian Portuguese, Ukrainian, Czech, Japanese, Simplified Chinese and Arabic. About fifty more are machine translated online the first time you choose them and kept on your computer. A fresh install starts in Polish. A change applies at once to the window, the tray menu, the application menu, notifications and dialog titles, without a restart.

![Settings, Editor & notifications: code editor, notifications on, notification sound off, muted agents and projects, and the interface language list](../../../assets/screens/agent-settings-general.webp)

## Open the view

Pick the language in any of these places:

- the language select in the title bar, on every screen: a globe and the current language by its native name;
- **Settings → Language and translation** and **Settings → Editor & notifications**, with the same select;
- **Settings → Appearance and tour**, the **Interface language** row;
- the **Interface language** menu in the application menu, with the installed languages.

Windows and Linux use `Ctrl` where this page says `⌘`.

## How to change the language

<Steps>

1. Click the language select in the title bar, or move to it with `Tab` and press `Enter`.

2. Type a few letters of a name or a code to filter the list, or move through it with the arrow keys.

3. Choose a language. The list has three parts: **System** at the top, **Installed**, and **More languages**, marked **machine translation**.

4. The interface changes. For a machine translated language that is not saved yet, a progress bar shows while the texts are fetched.

</Steps>

## How the languages work

| Choice | What happens |
| --- | --- |
| An installed language | Read from files inside the app. Nothing is downloaded. A text missing in a language shows in English |
| **Follow the system** | Picks the first system language that is installed, otherwise English. It follows a change of the system language while the app runs |
| A machine translated language | Translated online from the Polish source, in batches, and saved in the data directory |
| Your own language | Made in **Translate the Agent**, below, and kept in `user-languages.json` of the data directory, so updates keep it |

Arabic, and Hebrew, Persian or Urdu, turn the layout right to left: the sidebar moves to the right edge and the panes mirror, while code, terminals and diffs stay left to right. Dates, numbers, relative times and counted nouns follow the rules of the chosen language.

## Translate the Agent

**Settings → Language and translation → Translate the Agent** fixes any text or adds a language without a build.

- Each language shows how complete it is. Choose one, or type a code such as `nl` and press **Add language**.
- The table shows the English source beside your text, with a search and the filters **Missing** and **My changes**. **Save** applies a change at once.
- **Make it an editable translation** turns a machine translated language into your own, starting from a full draft.
- **JSON template** and **PO template** save the texts for another tool. **Import file…** reads a filled file back through the same check the installed languages pass and lists every problem.
- **Delete my changes** removes your own texts for that language. **Refresh translations** downloads a machine translation again.

## What is sent for translation

Only sentences of the app's own interface go to the translators (`translate.googleapis.com`, and `api.mymemory.translated.net` when the first fails), and only for a machine translated language. Your projects, tasks, code and file contents never do.

- Text that has no letters, or that looks like code, a path or an address, is not sent.
- Placeholders, code in backticks, addresses, paths, shortcuts and command flags inside a sentence are replaced with markers before sending and put back after.
- Texts that come from you or from your data are marked as not for translation: names, descriptions and texts of **Extensions** additions and the lines of the attention inbox.
- In the English interface, text that is already English stays on the computer.

## Offline and the network switch

- Installed languages and saved translations are used with no network at all.
- When you choose a machine translated language that is not saved yet and the computer is offline, a notice says that the translation will download once you are online. It finishes by itself when the connection returns.
- A text the translator could not return is tried again after a minute.
- With **No network calls by the app** on in [Privacy and network](/agent/data-and-network/), nothing is sent for translation, and only saved translations show.

<Aside type="note">
The translators are third-party services, so a machine translation can be wrong or odd. For a language you use every day, choose an installed one, or turn the machine translation into your own and fix it.
</Aside>

## Tips

- A finished translation can be sent to the project: save its **JSON template** and attach it to an issue or a pull request on the Agent's repository.
- The language of commit messages is a separate setting per project, in [Settings](/agent/settings/).

## Related pages

<CardGrid>
  <LinkCard title="Settings" href="/agent/settings/" description="Every section of Settings and its defaults." />
  <LinkCard title="Appearance and themes" href="/agent/themes/" description="Themes, the theme mode and text size." />
  <LinkCard title="Data and network" href="/agent/data-and-network/" description="What is sent over the network and the switch that stops it." />
  <LinkCard title="Shortcuts" href="/agent/shortcuts/" description="The command palette and the keyboard shortcuts." />
</CardGrid>
