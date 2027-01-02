# Agents over ACP

> Pick an agent from the registry of the Agent Client Protocol in Skribly Agent, install its package after a confirmation, start it in a pane beside your terminal sessions, answer its approvals and know what this mode leaves out.

The Agent Client Protocol (ACP) is an open way for an app and a coding agent to talk to each other. Skribly Agent since 1.3.0 can start an agent of the public ACP registry in a pane. You get the conversation, the agent's plan and its questions as text and buttons, not as a terminal screen.

The [supported agents](/agent/agents/) do not need this. Use it for an agent that is in the registry and not on that list, or when you prefer this view.

## How to start an ACP agent

<Steps>

1. Press **New session** and pick any installed agent at the top. The pick only opens the form; in this mode the registry decides which agent runs.

2. Choose the project and the **Working copy**. The agent always runs on this computer, also when another machine is chosen.

3. Under **Mode**, choose **ACP**, then pick the agent in **ACP Agent Registry**. The list is fetched when you open this mode.

4. Write the **First message (optional)** and press **Run**.

</Steps>

When the agent cannot start on this computer, the form says so under the list and shows the install text of the registry.

| The registry ships the agent as | What has to be on this computer |
| --- | --- |
| An npm package | `npx`, which comes with Node.js. When the package is not installed yet, `npx` downloads it at the start |
| A Python package | `uvx`, which comes with uv. When the package is not installed yet, `uvx` downloads it at the start |
| A program for your system | The program itself, on your `PATH`. The app never downloads it |

The app has no sign-in step for these agents. When an agent needs an account or a key, sign in with its own program first.

## How to install an agent of the registry

<Steps>

1. Open **Settings → ACP Agent Registry**. Each agent shows its version, a description, the install text and a link to its repository.

2. Press **Install**. The app shows the exact command, `npm install -g` or `uv tool install` with the package.

3. Read the command and confirm it. It runs in the install terminal of the app.

</Steps>

An agent shipped as a program has no **Install** button. Get it from its repository.

<Aside type="caution">
The packages come from the registry and their authors, not from Skribly. Read the command and look at the repository before you confirm it. A started agent runs with your rights in the folder you chose.
</Aside>

## Work in the pane

- **The conversation.** Your messages, the answers and each tool call with its state stand in one column. When the agent sends a plan, it stands beside them with a mark at each finished step.
- **Send a message.** `Enter` sends, `Shift+Enter` starts a new line. A message sent while the agent works waits until the turn ends.
- **Answer an approval.** The pane says that it waits for you, and the approval bar shows the choices the agent gave: once, always or no. An answer to an older question is refused.
- **Keys.** The first message and every later one are checked for keys. When the app finds one, it sends nothing until you decide.
- **Its own window.** The pane can be opened in a window of its own, like any session.

## What this mode leaves out

- An ACP session ends with the app and does not come back after a restart. A terminal session of a supported agent does.
- Messages are text only: no attachments and no images.
- The app gives the agent no MCP servers and no file or terminal access of its own. The agent uses its own tools and its own settings.

## What goes over the network

The app fetches the list from `cdn.agentclientprotocol.com`, only when you open it in **Settings** or in **New session**, and sends no token. With **No network calls by the app** on, the app does not fetch the list. The connections of a running agent are its own; see [Data and network](/agent/data-and-network/).

## Read next

<CardGrid>
  <LinkCard title="Agents and sessions" href="/agent/sessions/" description="Start a terminal or a chat, and read the states." />
  <LinkCard title="Supported agents" href="/agent/agents/" description="The agents the app finds on its own." />
</CardGrid>
