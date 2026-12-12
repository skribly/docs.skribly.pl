# Remote view and guest share

> Follow the chat threads and terminal panes of Skribly Agent from a phone on the same local network, send a message or answer an approval with Control from the phone, and share one chat thread with a guest who can only propose messages.

The remote view shows the chat threads and terminal panes of this computer in a phone or a browser on the same local network. With **Control from the phone** on, the phone can also send a message to a chat and answer an agent's approval. A guest share gives one chat thread to another person, who can follow it and propose a message that you send or discard.

Both work only while the app is open, on the local network, with no account and no cloud relay. They are not the **Remote** button of the composer, which starts Claude Code's own Remote Control; see [Agents and sessions](/agent/sessions/#the-agent-panel).

<Aside type="note" title="In the next release">
Everything on this page ships with the next release of Skribly Agent. Version 1.2.0, the latest release, does not have the remote view or the guest share yet.
</Aside>

## Turn on the remote view

<Steps>

1. Open **Settings → Sessions & control** and find the card **Remote view on the local network**.

2. Switch on **Remote view**. The badge shows the port.

3. The card lists one link per private address of this computer. Press **Copy link** next to one and open it on a phone or in a browser on the same network.

</Steps>

The view runs a small HTTP server on this computer's private IPv4 addresses (`10.x`, `172.16–31.x`, `192.168.x`), on a random port. It never listens on every interface or on a public address, and it answers only devices with a private or loopback address. If the computer moves to another network, turn the view off and on again to get the new links.

The switch is not saved: the view is off at every start of the app and stops when the app quits.

## What the pages show

The page **Skribly — remote view** lists **Chat threads** and **Terminal panes**. A chat shows its last messages, a pane its screen, and **All sessions** leads back to the list.

- The list refreshes every 4 seconds.
- A chat or a pane page has a **Refresh** link instead, so a refresh never clears a message you are typing.
- The pages speak Polish when the browser asks for Polish first, otherwise English.

## Control from the phone

Sending and approving need a second switch on the same card, **Control from the phone**. It shows while the view runs and is off every time the view starts. While it is off, the pages only read, and a message or an answer sent from them is refused.

<Aside type="caution">
With **Control from the phone** on, anyone with the link can give your agents work. Turn it on only while you use it, and only on a network you trust.
</Aside>

### Send a message

With **Control from the phone** on, a chat page whose agent is not busy has a box, **Message to the agent**, and **Send**.

- The message goes to the app window, which sends it the same way as the composer, with the chat's goal and its permission mode.
- The phone then shows the chat again with "Message sent to the agent."
- While the agent works, the form is hidden and the page says to send the message when it finishes.
- When the app window is closed, the message is refused and the page says to open the Skribly window on the computer.

### Answer an approval

When a terminal pane waits for an approval and the prompt was read whole, the pane page says "The agent is waiting for your approval" and shows the question, the command and the agent's own choices as buttons.

- The "always" choice (do not ask again) is never offered on the phone; it stays on the computer.
- The answer goes through the same check as the pane's own buttons. If the screen changed in the meantime, nothing is typed and the page says "This question is no longer waiting for an answer. Refresh the page." A late answer never answers a different question.
- An approval whose command could not be read whole offers no buttons.
- With **Control from the phone** off, the page only says that the agent is waiting.

## Share one thread with a guest

A guest share gives one chat thread to another person on the same network. The guest follows it and can propose a message, but nothing reaches the agent until you send it.

<Steps>

1. In the chat, press **Share with a guest** in the composer toolbar.

2. The links show below the toolbar, one per address of the local network. Press **Copy link** and give the link to the guest.

3. The guest opens the page **Shared thread**, follows the thread and can write a message and press **Propose**.

4. Each proposal shows below the conversation as **Guest proposal** with **Send**, which sends it through the chat's own send, and **Discard**.

5. To end the share, press **Share with a guest** again and then **Stop sharing**.

</Steps>

What a guest can and cannot do:

- A guest link has its own token, different from the remote-view links. It shows only that thread, never the list of chats and panes.
- A guest cannot send to the agent or answer an approval. A proposal does not need **Control from the phone**, because it only reaches you.
- The guest sees the whole thread, tool output included, so share only a thread you are happy to show.
- At most 20 proposals wait for one share. When the limit is reached, the guest page says to try again later.

If the remote view is off, the share runs the same local-network server on its own, with the same private addresses, checks and limits, but it does not turn the remote view on: that server then answers only the guest links. Shares and proposals live in memory only. Stopping the last share stops a server the remote view does not use, and turning the remote view off or closing the app ends every share.

## How the links are protected

- Every link carries a random 32-byte token in its path. Share a link only with people you trust.
- The pages travel as plain HTTP, not HTTPS, so anyone who can read the traffic of the network can read the link. Use the view only on a network you trust, such as your home Wi-Fi.
- More than 30 wrong links from one address in a minute are answered with `429` until the minute ends, and one address can send at most 30 forms a minute.
- A request whose `Host` header is not an address or the host name of this computer is refused. A `GET` or `HEAD` with an `Origin` header is refused too.
- A form is accepted only from a page of this server: `Sec-Fetch-Site` must be `same-origin` when the browser sends it, and the `Origin` header must equal the `Host`.
- The pages use the referrer policy `same-origin`, so the link with the token is not sent to another site.

**Settings → Privacy and network** lists the remote view with its address and when it runs; see [Data and network](/agent/data-and-network/#ports).

## Related pages

<CardGrid>
  <LinkCard title="Agents and sessions" href="/agent/sessions/" description="Chats, terminal panes and the approvals of agents." />
  <LinkCard title="Chat tools" href="/agent/chat-tools/" description="The other tools of the chat composer." />
  <LinkCard title="Settings" href="/agent/settings/#sessions-and-control" description="The Sessions & control section." />
  <LinkCard title="Data and network" href="/agent/data-and-network/" description="Every connection, folder and port of the app." />
</CardGrid>
