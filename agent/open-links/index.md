# Open in Skribly Agent links

> Open a task in Skribly Agent from a tracker page, a chat or a script with a skribly://open link, and see which links the app accepts and which it refuses.

A link of the form `skribly://open` opens Skribly Agent on the **Tasks** view of the task it names. A tracker page, a chat message, a note or a script can hold such a link. The link only brings the task into view: it never starts an agent, runs a command or fetches anything.

## Link format

```text
skribly://open?tracker=<host>&issue=<KEY>
skribly://open?tracker=<host>&issue=<KEY>&session=<id>
```

| Part | Meaning |
| --- | --- |
| `tracker` | The host of one of your tracker accounts, for example `tracker.example.com`. The app compares it with the addresses in **Settings → Task trackers**. |
| `issue` | The task key: letters, digits or `_`, a dash and a number, for example `ABC-123`. The app turns it into upper case. |
| `session` | Optional. Letters, digits, `_` and `-`, up to 64 characters. The notice shows it next to the key. |

The older forms `skribly://task/<KEY>` and `skryba://task/<KEY>` still work. They carry no tracker host, so the app looks the key up only among your local tasks.

## What happens when you open a link

1. If the task is in one of your projects, the app switches to that project, opens **Tasks** and shows **Opened task ABC-123 from a link.**
2. If no project has the task yet, the app opens **Tasks** and shows **Task ABC-123 is not in any project. Fetch it from the tracker in the Tasks view.**
3. If the link is not valid, or its tracker host is not one of your tracker accounts, the app shows **Rejected the Skribly Agent link: invalid format or unknown tracker host.** and stays where it is.

## Which links the app refuses

The app refuses a link that:

- uses another scheme than `skribly` or `skryba`,
- has a user name, a password, a port or a `#` fragment,
- has a path after `open`, or a parameter other than `tracker`, `issue` and `session`,
- has no `tracker` or no `issue`, or a key or host that does not match the format above,
- is longer than 200 characters, or holds a `javascript:` value.

<Aside type="note">
The link can carry only a tracker host, a task key and an optional session id. It has no place for a path, a command or a prompt, so a web page cannot make the app run anything through it.
</Aside>

## Where the system sends the link

- **macOS:** the app registers `skribly://` and `skryba://` when it starts, so a link opens the app even when it was closed.
- **Windows and Linux:** a link starts the app with the link as an argument. When the app is already open, the link goes to the running window.
