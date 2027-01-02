# Calendar

> The calendar of Skribly Tracker - issues with a due date beside the events of your Google, Outlook or iCloud calendar, an issue made from an event, and your issues shown in Google Calendar.

**Calendar** shows your issues with a due date beside the events of the calendars you connect. It works the other way too: a private address shows your issues in Google Calendar. No Google account is linked, and only you see the events.

:::note[Since 0.8.0]
The calendar of all your projects, the connected calendars and the page **Today and tomorrow** came with Tracker 0.8.0. The tab **Calendar** of one project is older and is described in [Plan versions and time](/tracker/planning/#calendar).
:::

## Read the calendar

**Calendar** in the sidebar holds the issues of every project you see. Choose **Month**, **Week** or **Agenda**.

- A filled entry with the mark of a task is an issue. An outlined one with the mark of a calendar is an event.
- Press a day to add an issue due that day.
- Open an event to see when and where it is, and go to it in your own calendar.

**Today and tomorrow** is the short version, made for a phone: what is late, and what is due today and tomorrow, with your events of those days. The tick beside an issue moves it to a finished status, and a second press moves it back. An issue shows an hour when its project has a custom text field named "Hour", "Time" or "Godzina".

## Connect a calendar

1. Open Google Calendar on a computer: **Settings**, your calendar in the list on the left, then **Integrate calendar**.
2. Copy the **Secret address in iCal format**. It ends with `/basic.ics`.
3. In the Tracker open **Preferences → Calendars**, name the calendar, paste the address and press **Connect**.

:::caution
Whoever has the secret address can read your whole calendar. Paste it only here and never send it to anyone.
:::

- **How often.** The Tracker reads the calendar every 10 minutes and never writes to it. **Refresh now** reads it at once, at most five times in ten minutes.
- **Which calendars.** Google, Outlook (`outlook.office365.com`, `outlook.live.com`) and iCloud (`*.icloud.com`). Other addresses are refused.
- **Who sees it.** Only you. An administrator does not see your events either. The address is stored encrypted and never shown again.
- **A new address.** If you reset the secret address in Google, press **Change** and paste the new one.
- **Disconnect** removes the events and the address. Issues made from the events stay.

## Make an issue from an event

Open the event, choose a project and press **Make an issue**. The issue gets the title, the date and the hour of the event, and a link back to it. An event becomes an issue only once.

## Let entries become issues by themselves

The rule is off until you switch it on, for each calendar: **Change → Turn entries into issues**, then a project.

| The title begins with | What the Tracker makes |
| --- | --- |
| `ZROBIONE:` | A finished issue, once the entry has begun |
| `Agent:` | An open issue with the label `agent` |

You can change both prefixes. When the entry changes, its issue follows. When the entry is deleted, the issue stays.

- **Invitations are never used**, so nobody can give your agent a task by inviting you.
- **`Agent:` works only with the secret address of your own Google calendar.** With any other calendar open the entry and press **Make an issue**. The prefix of finished work works with every calendar.
- **Whoever may change your calendar** can write an entry for the agent too.

## See your issues in Google Calendar

1. In **Preferences → Calendars** choose the issues: those assigned to you, and every issue of the projects you pick.
2. Press **Create the address** and copy it. It is shown only once.
3. In Google Calendar press **+** next to **Other calendars**, choose **From URL** and paste it.

Google reads such an address only a few times a day, so a change can take up to a day to show there. In the Tracker you see it at once.

The address works without a sign-in, so treat it like a password. A new address stops the old one, and **Delete the address** switches it off. It also ends when you change your password in the Tracker, when a sign-in shows that you left the organisation, or when an administrator ends it in **Administration**. After 30 days without a sign-in it answers nothing and your calendars are not read, until you sign in again.

## On your own server

- The [worker](/tracker/self-hosting/) has to run, because it reads the calendars.
- `TRACKER_ID_CLIENT_SECRET` has to be set, because the addresses are encrypted with it. With a new secret everyone pastes their address again. See [Configuration](/tracker/configuration/).
- Leave `/calendar/feed/` out of the access log of your proxy, so the private addresses are not written to a file.

## From a script or an agent

`GET /calendar` answers the issues and your events between two days, at most 62 days apart, and the MCP tool `calendar.read-calendar` does the same. An API token cannot connect a calendar or make an address: those calls answer `403`, because an agent may hold the token. All the calls are in the [API reference](/tracker/api/).

## Read next

- [Plan versions and time](/tracker/planning/)
- [Follow and answer an agent](/tracker/mission-control/)
- [Personal access tokens](/tracker/tokens/)
