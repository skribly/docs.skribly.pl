# Review the work of agents

> The work record of an issue in Skribly Tracker - what a coding agent did, what is not recorded, how to accept or return the work, and monthly limits.

When a coding agent works on an issue, it opens a session there. The **work record** of the issue gathers every session on one page: the plan, the rules, the questions, the checks, the tokens and the cost. A person then says whether the work is accepted.

:::note[Who sends the records today]
The Tracker takes work records since 0.6.0. An agent or a script of yours can send them through the [REST API](/tracker/api/). agent-skills sends them since 0.6.0, switched off until you turn on its [work record hook](/skills/tooling/#work-record). Skribly Agent sends them since 1.3.0, also switched off at first.
:::

## See what an agent did

Open the issue and choose **Work record** beside **Agent sessions**. On top are the totals of the issue, then the decision of a person, then each session, newest first.

| Part | What it shows |
| --- | --- |
| **Plan** | The steps the agent set itself, with the state of each |
| **Rules in force** | The name, the version and the fingerprint of each rules file, such as `AGENTS.md` |
| **Questions and answers** | What the agent asked for, and who or which rule answered |
| **Checks** | The commands it ran, each passed or failed |
| **Tokens and cost** | Tokens by model, with the cost when it is known |

**Print** gives a clean page for paper or a PDF, and **Download JSON** saves the same record as a file. Whoever sees the issue sees its record.

**AI Agents → Work records** lists every issue agents worked on, in the projects you see. You can narrow it by project, agent and decision. Work nobody has judged says **No decision yet**; on a phone the page **To approve** in the sidebar is the easier way through it.

## What is not recorded

The record holds what the agent reported. The Tracker does not watch the agent and does not fill in the gaps: where nothing came, the page says so, for example "The agent reported no checks."

- **Cost under a subscription.** A subscription has no cost per session, so the page shows the tokens and the word **Subscription**.
- **Cost without a known rate.** It is shown as **No price** and counted beside the total, never guessed.
- **Late reports.** A session takes entries for 24 hours after it ends, and none after that.
- **Corrections.** An entry is never changed or removed on its own. It goes only when its issue is deleted.

A session shows its newest 200 entries of each kind. The totals count all of them.

## Read the checks and the approvals

A check is a command and its result, such as `npm test` and **Passed** or **Failed**. The number on top says how many of all checks passed.

An approval is a question the agent asked before it went on. The answer is **Allowed**, **Denied** or **No answer**, with the person or the rule that gave it. When a program reports that a person answered but cannot say who, the page shows **A person**.

## Accept, return or discard the work

1. Open the **Work record** and read it.
2. Under **Decision** choose the session when there are several, and add a note if you like.
3. Choose **Accept**, **Return for changes** or **Discard**.

Your name and the time stay with the decision. A later decision does not erase an earlier one: the last one counts, and the others are under **Earlier decisions**. The decision does not change the status of the issue or its pull request.

Anyone who may change the issue can decide, but only signed in to the Tracker. Every API token is refused, a personal one too, because an agent may hold it.

## Set a monthly limit

A manager of the project or an administrator sets it in **Settings → Limits for AI agents**.

1. Type a **Cost per month** with its currency, a number of **Sessions per month**, or both. An empty field means no limit.
2. Save. The card shows what the calendar month has used so far.

At 80 percent the managers get a notice in their inbox, and another one at the limit. From then on no new session starts, while a session that is running goes on to its end. To go further, raise the limit or press **Let one more session start**.

- The cost is what the agents report. An agent that reports nothing is held only by the number of sessions.
- Only a cost in the currency of the limit counts. Nothing is converted.
- With a subscription use the number of sessions, because there is no cost to count.
- API tokens cannot change a limit.

## Read next

- [Follow and answer an agent](/tracker/mission-control/)
- [Projects, members and wiki](/tracker/projects/)
- [Personal access tokens](/tracker/tokens/)
- [REST API guide](/tracker/rest-api/)
