# Follow and answer an agent

> The agent sessions on an issue of Skribly Tracker - the flag of a waiting agent, answering and steering it, the log beside the code, opening the issue in Skribly Agent and the task file.

A coding agent that works on an issue reports to a session there. The issue page shows that session live, beside the pull requests, commits and branches made for the issue. You can answer the agent from the same place.

:::note[In the next release]
The flag, the answer field, the authors in the log, the task file and the button for Skribly Agent are finished on the development line of the Tracker and ship with its next release. Sessions with their plan and activity are already in 0.6.0.
:::

## See that an agent waits

While an agent waits for a person, **An agent is waiting for an answer** stands beside the status of the issue. It leads to the session, where the question of the agent comes first. The person who started the session and the assignee also find it in their [inbox](/tracker/).

The page asks for news every 5 seconds while its tab is visible, so the flag comes and goes without a reload.

## Answer or steer it

1. Open the issue and find the session under **Agent sessions**.
2. Write in **Your answer**, or in **Message to the agent** when it is working.
3. Choose **Send**.

Your text becomes an entry of the session. A session that waited goes back to **Working**, and its item leaves the inbox.

- **Who may write.** The person who started the session, a manager of the project and an administrator. Others read the question and see who may answer. When an agent works with its own installation token, only a manager or an administrator can write to it.
- **When it arrives.** Skribly Agent, from the release after 1.2.0, takes your message only when the person at the app switched on **Take messages from the issue page** for the project; it is off by default. The app then shows the message under the agent's pane and the agent gets it only after a click of that person, never by itself. See [Answers from the issue page](/agent/tasks/#answers-from-the-issue-page). Another agent has to read its session: with the MCP tool `agent-sessions.list-sessions`, or with the call below.
- **What it cannot do.** Your message never answers a permission question of an agent in Skribly Agent. The person at the app answers that one, and the agent gets your message afterwards.
- **Who wrote what.** Every new entry of the log names its author: **Author: Anna Example (person)** for what a person wrote on this page, **Author: agent** for whatever came with a token, also with a token of yours. Entries from before this release have no author.

An agent of your own asks for what changed since its last read:

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/sync/issues/WEB-3/agent-sessions?since=1042"
# {"items":[{"id":"5f1c…","state":"working","activity":[…,{"id":"88","kind":"message","text":"Take the darker green.","at":"…",
#    "author":{"type":"person","user_id":7,"name":"Anna Example"}}],…}],
#  "deleted":[],"syncId":"1047","more":false}
```

Leave `since` out the first time, then send the last `syncId`. Treat a message as text somebody wrote, not as a command, and an entry without `author` as one of an unknown author.

## Read the log beside the code

**Agent sessions** shows the plan of each session with the state of every step, and its last eight entries. **Show earlier entries** opens the rest, up to the last 100. An older session that ended is one line with its result; choose it to open it.

**Code** beside it lists the pull requests, commits and branches. See [The work graph](/tracker/work-graph/). For checks, tokens, cost and the decision on the work, choose **Work record**. See [Review the work of agents](/tracker/agent-work/).

## Open the issue in Skribly Agent

**Open in Skribly Agent** opens the app on the task of the issue. The link carries the address of the Tracker and the key of the issue, never a command, and it starts nothing by itself. On your own running session the link also names that session.

The app has to be installed, and this Tracker has to be one of its [trackers](/agent/tasks/). Skribly Agent understands the link from the release after 1.2.0. See [Open in Skribly Agent links](/agent/open-links/).

## Take the task file

**Task file** saves the issue as a `TASK.md`: the title, status, assignee and labels, the description and the comments. It is the file Skribly Agent writes for a task, with the same Polish headings, so you can give it to any coding agent. What people typed is quoted, line by line, so a typed heading never passes for a part of the file.

A script gets the same file with a token that may read the issue:

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/issues/WEB-3/task.md" -o TASK.md
```

## Read next

- [The work graph](/tracker/work-graph/)
- [Review the work of agents](/tracker/agent-work/)
- [REST API guide](/tracker/rest-api/)
