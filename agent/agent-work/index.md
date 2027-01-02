# Agent work

> See what your coding agents did on one day, follow one session on a timeline of messages, files, approvals and commits, or compare two sessions side by side.

The **Agent work** view shows what the agents did: one day in a list, one session on a timeline, or two sessions side by side. It reads the session files the agents write themselves, so it also covers sessions started outside Skribly Agent. It is in the app since 1.4.0.

## Open the view

- Choose **Agent work** in the **Insights** section of the sidebar, or
- open the command palette (`⌘K`) and choose **Agent work**.

The app reads the files when you open the view, change the day, press **Refresh** or open a session. Nothing runs on a timer.

## A day

The arrows go to the day before and after, and **Today** comes back. Above the list are the sums of the day: sessions, your messages, changed files, commits, working time, tokens and, when cost is on, the cost.

| Group | What is in it |
| --- | --- |
| **Waiting for you** | An open pane that asks for a decision, or a finished turn you have not looked at |
| **Working now** | An open pane or chat in the middle of a turn |
| **Ended with an error** | The last turn ended with an error of the agent or its service |
| **Stopped midway** | The last turn has no final answer: it was interrupted, or the program was closed |
| **Finished** | The agent answered the last message |

**This project** and **All projects** choose whose sessions are listed. **Copy the summary** copies the day as Markdown, for a stand-up note or a report.

## The timeline of a session

Choose a session to see your messages, the files the agent changed, what you allowed or refused, and the commits made while it worked. Each kind can be hidden, and the search narrows the list to a word. Below the timeline is the last answer. An open session has **Go to the pane**; any other can be resumed in a terminal.

## Two sessions side by side

Mark **Compare** on two sessions, also of two different days. You see the agent, the model, the state, the working time, tokens and cost of both, the files both changed and the files only one did, and the last answer of each.

## Limits

- It covers Claude Code, Codex and Copilot CLI, sessions of the last 90 days, at most the 500 newest. The other agents have no session file the app reads.
- It needs your consent per agent, asked once (**Settings → Privacy and network**), like the session history.
- Keys and tokens in texts are masked. Nothing is written to disk or sent anywhere.

## Related pages

<CardGrid>
  <LinkCard title="Session history" href="/agent/session-history/" description="Past sessions and resume." />
  <LinkCard title="Usage board" href="/agent/usage/" description="Tokens per day, agent and project." />
  <LinkCard title="Attention inbox" href="/agent/inbox/" description="The sessions that wait for you." />
</CardGrid>
