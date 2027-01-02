# Hide private data while you share the screen

> Cover keys, tokens, e-mail addresses, account names and sign-in codes in the window of Skribly Agent before you share or record the screen, and know what stays visible.

Before you share or record your screen, Skribly Agent can cover private text in its window. It works in chats, diffs, the editor, settings and terminals. The switch is off by default and is in the app since 1.3.0.

## How to turn it on

<Steps>

1. Open **Settings → Privacy and network** and switch on **Hide private data while the screen is shared**, or run the command of the same name from the command palette.

2. Look at the title bar: a button with a crossed-out eye shows that private data is hidden.

3. Start sharing or recording the screen.

</Steps>

To show the data again, click that button, run **Show private data** from the command palette or turn the switch off. The setting is kept when you close the app, so it stays on until you turn it off.

<Aside type="caution">
The app cannot tell that the screen is shared or recorded. Turn this on before you start, and look through the views you want to show.
</Aside>

## What it covers

| What | Notes |
| --- | --- |
| Keys and tokens | Those in the shape of known services, and a value after a name such as token, secret, password or key |
| Private keys in PEM | Also when only a part of the key is on the screen |
| E-mail addresses | A git address such as `git@github.com` stays visible, because it is not a mailbox |
| Names of your accounts | The connected Git and tracker accounts, from three characters up |
| One-time sign-in codes | A code such as `ABCD-1234` on a line that speaks of a code |
| Links of the remote view and of a guest | Shown as dots |

A text field that holds something private shows dots instead of its text, and a tooltip with private text does not appear.

## What it does not cover

- Web pages in the **Browser** view.
- Images, including pasted screenshots.
- Window titles and system notifications.
- Other programs and other windows of your desktop.
- A secret with no known shape, or one split over several lines. The app looks for patterns and does not know which text is private to you.

The text itself does not change. Copying still gives the real value, and agents still read and write the real text.

## Read next

<CardGrid>
  <LinkCard title="Data and network" href="/agent/data-and-network/" description="What the app stores and where it connects." />
  <LinkCard title="Remote view and guest share" href="/agent/remote-view/" description="Show one chat to a person without sharing the screen." />
</CardGrid>
