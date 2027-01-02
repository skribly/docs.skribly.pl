# Chat tools

> Hide the agent's work, read the tool log, start a new agent context, get a suggested next message, open a side chat or a chat without a project, mention sessions, pull requests and models, attach files to an approval or a window snapshot, settle a session and open a past session as a chat in Skribly Agent.

Tools of the chat in the agent panel and in a chat tab. None of them sends anything to an agent until you press a button or send a message.

## Hide the agent's work

Above a chat thread with tool calls:

- **Hide the agent's work** folds each run of tool lines into one row that counts the hidden steps. Your messages, the agent's answers and errors stay on screen. **Show the agent's work** brings the lines back. The choice is remembered on this computer.
- **Tool log** lists every tool call of the chat once, with the number of the prompt it answered. **Close the tool log** hides it.

## Start a new agent context

**New context** in **…** (**More actions**) under the message field keeps the conversation on screen above a divider, and your next message starts a new agent session. A later switch of agent or a rewind carries only the messages after the divider. The button is off while the agent works, in an empty chat, and right after a divider.

## Switch the agent with a summary

When you switch the agent in a chat, the next agent first gets a short summary before the transcript: the goal, your last request, the last answer, the files the earlier agent changed, its open tasks and its last shell commands. The summary is built from what the chat already holds; nothing extra is read.

## Suggest the next message

After an agent answers, **Suggest the next message** in **…** (**More actions**) under the message field asks a one-shot run of the same agent, without permission to edit, for one next message. It gets the last six turns, each cut to 1,500 characters, and the session goal when there is one; tool output is not part of the request.

The suggestion shows above the empty composer with **Insert**, which puts it in the field, and **Dismiss suggestion**. Nothing is sent by itself, and nothing runs until you choose it. The item is off while there is text in the composer.

## Side chat

**Side chat** in **…** (**More actions**) under the message field opens a short chat beside the session for a question that should not mix into the main history.

- It starts in the supervised permission mode.
- It keeps the last six turns of the main thread, each cut to 1,200 characters, as read-only context and sends them with its first message.
- Nothing from the side chat is written into the main thread.

## Chat without a project

With no project open, the agent panel offers **Chat without a project**. The chat runs in an empty folder under the app data folder (`scratch/<date-time-id>`).

<Steps>

1. Press **Chat without a project** and talk to the agent as usual.
2. To keep the work, press **Attach to a project** in the composer and pick a project. The chat moves to that project's folder and the project opens.
3. Your next message starts a new agent session in the project and carries the earlier turns.

</Steps>

Chats without a project stay in the conversation menu of the panel, marked _without a project_, also while a project is open. **Remove unused scratch folders** in the empty panel removes, after a confirmation, the scratch folders no chat points at any more, with the files the agent wrote in them.

## Mention a session, a pull request or a model

In the composer, type `@` after a space or at the start to list the other chat sessions and, when the agent lets you pick one, its models. Type `#` to list the open pull requests of the project; the list is read through `gh` when it first opens.

- A pick becomes a chip on the draft. Typing on hides the list, so `@file` mentions for the agent still work.
- From the keyboard: the up and down arrows move through the list, `Enter` or `Tab` picks, `Escape` closes it.
- On send, a session chip adds the last four turns of that session (each cut to 800 characters), and a pull request chip adds its number, title and link.
- A model chip sends that one message with the chosen model and leaves the chat's own model as it was. Only one model chip is kept.

## Attach files to an approval

When an agent asks for a decision, the approval bar has a paperclip (**Attach a file to the answer**). Pick screenshots or logs, then press a choice. After the answer is accepted, the session gets a short message naming the files, so a yes or a no can come with evidence. **Remove attachment** drops a file before you answer.

## Attach a window snapshot

The paperclip of the composer (**Attach**) has **Window…**, for a screen the agent should see but you cannot paste.

<Steps>

1. Press the paperclip and choose **Window…**. The dialog **Attach a window snapshot** lists the windows open on the desktop, each with a small preview.
2. Pick a window. A snapshot of it is saved in `attachments/` of the app's data folder and attached to the draft, like a pasted image.
3. The app then reads the text on the snapshot and attaches it too, as a `.txt` file next to the image.

</Steps>

- Nothing is captured until you open the list. On macOS the system asks for the Screen Recording permission the first time, and a refused permission is said in the dialog.
- The text comes from the system's own text recognition, on this computer, and no OCR library comes with the app: Vision on macOS through the `swift` of the Xcode Command Line Tools, used only when those tools are installed, so no install dialog opens; `Windows.Media.Ocr` on Windows, with an installed OCR language; `tesseract` on Linux when it is on the `PATH`.
- With no text recognition, or no text found, only the snapshot is attached and the dialog says why.
- A line of the text that looks like a key, a token or a password is masked in the text file. The image is not changed, so check the preview before you pick a window.
- Both files stay on this computer until you send the draft.

## Settle a session

Beside a session in the Agents view and on its overview card, **Mark the session as settled** marks finished work. The session leaves the attention inbox and the "waiting for you" list for good and shows a **Settled** badge until you press **Reopen the session**. Settling does not stop the agent or close its pane.

When the session works in a linked worktree and the project trusts a `settle` command from `.skribly/actions.json`, settling also runs that command in the worktree. See [Worktrees](/agent/worktrees/#checked-in-setup-and-tidy-up).

<Aside>There is no separate archive. To archive a session, settle it and close its pane; the [session history](/agent/session-history/) can open it again later.</Aside>

## Open a past session as a chat

In the [session history](/agent/session-history/), **Open in** offers **Terminal** or **Chat**. A Claude Code, Codex or Copilot CLI session opened as a chat continues through the agent's own resume, without edit rights until you allow them. The choice is remembered.

By default the app reads only the start of the session file, so the chat begins with a short note instead of the earlier messages. To see them, turn on **Settings → Privacy and network → Load earlier messages** (off by default). The app then reads the end of that one session file and shows the last 40 messages of you and the agent, each cut at 4,000 characters. Tool calls are skipped, and the messages never reach the network or the logs. The agent's history consent is checked each time.

## Reply, bookmark and save an answer

- **Reply** under an answer puts a **Replying to** bar above the composer, and the next message carries that answer as a quote.
- **Bookmark** marks an answer. The bookmark button in the header of the chat lists the marked answers and moves the conversation to the one you pick.
- The pencil on a message that waits in the queue opens it in the composer. While you edit it, it is not sent.
- **Save the conversation as Markdown** in the header of the chat writes your messages and the answers to a file you choose. API keys of a known shape are masked; tool steps and commands are left out.

## Run a shell command from the chat

A message that starts with `!` runs as a shell command in the folder of the chat, and the chat shows its output. A command you did not type yourself is first shown in full and runs only after you confirm it. Neither the command nor its output is sent to the agent.

## Send one message to several models

In **New session**, turn on **Send the same task to several agents** and click the cards of the agents. **Run sessions** gives each of them the same message, a session and a git worktree of its own. Each starts with its **Default** model; open its row to choose other models or several of them. When you type no branch, it is named after the message. Every agent uses the limit of its own account.

A chat that ends while you look at another pane is marked **done** and waits in the inbox under **Chats with a new answer**. **Show the changes beside the pane** in the header of a chat lists the files its agent changed, and **Compare** in [Agent work](/agent/agent-work/) puts two of them side by side.

## Previews, diagrams and formulas

A file chip opens a preview of an image, code, Markdown, a table or the list of files in a ZIP archive. A code block marked `mermaid` in a Markdown preview or a document is drawn as a diagram, and LaTeX in an answer as a formula.

## A local model for chat titles

**Settings → Agents → Model for short text** can name an OpenAI-compatible endpoint and model on this computer, for example a local Ollama at `http://localhost:11434/v1`. A chat then gets a short title after its first answer without spending an agent on it. Only an address on this computer is accepted (`localhost`, `*.localhost`, `127.x.x.x` or `[::1]`), and there is no key field. Empty fields turn the feature off.
