# Account and organisation

> How a Skribly ID account, an organisation and the apps fit together - sign up, create your organisation, open the Tracker and Hub, invite people, and what each role may do.

One **Skribly ID** account signs you in to every Skribly app at [id.skribly.pl](https://id.skribly.pl/account). The apps, such as Skribly Tracker and Skribly Hub, work inside an **organisation**: the shared place of a team, with its own people, roles and data. An account on its own is not enough to open an app; it needs to belong to at least one organisation. You can create your own in a minute, or join one when someone invites you.

## How it fits together

<FlowDiagram
  id="journey"
  title="From a new account to working in an app"
  steps={[
    { title: 'Create an account', text: 'At id.skribly.pl, with your e-mail address, Google or Microsoft.' },
    { title: 'Create an organisation', text: 'Skribly ID makes it and you become its owner.' },
    { title: 'Open an app', text: 'Sign in to the Tracker or Hub with the same account.' },
    { title: 'The app gets ready', text: 'The Tracker makes the space of your organisation on your first visit.' },
    { title: 'Work and invite', text: 'Create projects and issues, and invite your team.' }
  ]}
/>

Skribly ID keeps the accounts and the organisations. Every app asks Skribly ID who you are and which organisations you belong to, with your role in each, and keeps the data of each organisation apart from every other organisation.

## Create an account \{#create-account\}

1. Open [id.skribly.pl/account](https://id.skribly.pl/account) and choose **Create an account**.
2. Enter your e-mail address and choose **Send me a link**. The link works once and for 15 minutes.
3. Open the link, choose the name people will see and a password of 12 to 1024 characters.
4. Sign in. You can add an authenticator app or a passkey later on your account page.

With **Continue with Google** or **Continue with Microsoft** you skip the e-mail link: Skribly ID asks only for the name people will see. This works when the provider confirms your address.

## Create an organisation \{#create-organisation\}

A new account belongs to no organisation, so your account page starts with **Create your organisation**. The same page opens from an app that could not let you in: the **Create your organisation** button of its error page.

1. On your account page choose **Create organisation**, or open [id.skribly.pl/account/organisations/new](https://id.skribly.pl/account/organisations/new).
2. Enter the name of the organisation, for example your team, your company or just your own name.
3. Optionally enter a short address: lower-case letters, digits and hyphens. Leave it empty and Skribly ID makes it from the name.
4. Choose **Create organisation**. You are its **owner**.

If you came from an app, Skribly ID sends you straight back to it and the app signs you in again, now with your new organisation. Otherwise the account page lists the organisation with your role.

<Clip id="account-organisation" />

## Open the Tracker and Hub \{#open-an-app\}

When you sign in to an app, Skribly ID tells it which organisations you belong to. The app lets you in when there is at least one; the Tracker makes the space (the workspace) of your organisation the first time someone of that organisation signs in, so you never set it up by hand.

<FlowDiagram
  id="sign-in"
  title="What an app checks when you sign in"
  steps={[
    { title: 'Sign in at Skribly ID', text: 'The app sends you to id.skribly.pl and you sign in there.' },
    { title: 'Your organisations', text: 'Skribly ID tells the app your organisations and your role in each.' },
    { title: 'The space is ready', text: 'The Tracker opens the space of your organisation, or makes it the first time.' },
    { title: 'You are in', text: 'You see the projects of the organisation in your role.' }
  ]}
  branch={{ from: 1, title: 'No organisation', text: 'The app says that your account is not in an organisation yet, with a button to create your organisation.' }}
/>

You belong to more than one organisation? The Tracker opens the first one that already has its space; Hub shows every organisation you may manage.

## Invite people and roles \{#invite-people\}

An owner or an admin adds people on the **organisation page** of Skribly ID: on [your account page](https://id.skribly.pl/account), under **Your organisations**, choose **Open** next to the organisation. Managing people needs a sign-in with a second step (an authenticator app or a passkey).

<FlowDiagram
  id="invite"
  title="How a person joins an organisation"
  steps={[
    { title: 'Invite a person', text: 'On the organisation page, choose the role, how long the link works and an e-mail address (required for an admin).' },
    { title: 'Copy the link', text: 'The link is shown once. Send it yourself; with an address and mail set up, Skribly ID also mails it.' },
    { title: 'Open the link', text: 'The person signs in, or creates an account and comes back to the invitation.' },
    { title: 'A member', text: 'They join with the chosen role, and the Tracker and Hub let them in.' }
  ]}
  branch={{ from: 2, title: 'Not the right account', text: 'A link made for an address works only for the account with that address.' }}
/>

<Clip id="account-invite" />

1. Choose **Invite a person**, pick the role (**Admin**, **Member** or **Viewer**) and how long the link works (**1 hour**, **1 day** or **7 days**).
2. Enter an e-mail address to make the link work only for that person, or leave it empty for an **open link** that the first person to accept it uses. An open link makes a person a **Member** or a **Viewer** only: to invite an **Admin**, enter their address, so nobody else who sees the link can become an admin (see [An admin invitation needs an e-mail address](/account/errors/#admin-needs-email)).
3. Choose **Copy link** and send it. It works once; Skribly ID keeps only a fingerprint of it, so it cannot show it again.
4. **Pending invitations** lists the links nobody used yet; **Revoke** turns one off.

The same page lists the members with their roles: an owner or admin changes a role or removes a member there. The owner's row has no controls, so an organisation always keeps its owner.

### What each role may do \{#roles\}

| Role | Skribly ID (organisation page) | Hub | Tracker |
| --- | --- | --- | --- |
| **Owner** | Invites, changes roles, removes members, revokes invitations. One per organisation; the role cannot be changed or removed | Manages people, invitations, installed apps, tokens and the audit log | Admin of the workspace |
| **Admin** | The same as the owner, except for the owner's row | The same as the owner | Admin of the workspace |
| **Member** | Sees the organisation and their own role | Opens Hub; no admin pages | Works: creates and changes issues, comments and logs time |
| **Viewer** | Sees the organisation and their own role | Opens Hub; no admin pages | Reads only |

## Change your password \{#change-password\}

1. On [your account page](https://id.skribly.pl/account#password) go to **Password** and choose **Change password**.
2. Enter your current password and a new one of 12 to 1024 characters.
3. If your account has an authenticator app and you signed in here without it, enter a code from the app or a recovery code. With only a passkey, sign out and sign in again with it first.
4. Choose **Save the new password**.

You stay signed in to Skribly ID in this browser, and every other device has to sign in again. A reset link from an earlier mail stops working, and your personal tokens keep working. When mail is set up, Skribly ID also sends you a notice of the change.

An account made with Google or Microsoft has no password at first. Choose **No password, or you forgot it? Set one by mail** in the same place. A reset by mail also ends your personal tokens.

## Sign out on all other devices \{#sign-out-other-devices\}

1. On your account page go to **Devices and sign-ins**. It lists every browser and app window signed in to Skribly ID now.
2. Choose **Sign out on all other devices** and confirm with **Yes, sign out everywhere else**. To end only one, choose **Sign out there** beside it.

:::note[An open app stays signed in for a while]
Both a password change and this button end the sign-ins at Skribly ID, not the apps that are already open. An open app keeps its own session until it ends: up to 8 hours in Hub, and in the Tracker for as long as it is in use. To end it at once, sign out in that app.
:::

In the Tracker, the account menu has links to both places under **Skribly account**.

## Profile picture and apps directory

On **id.skribly.pl/account** you can upload a profile picture (PNG, JPEG or WebP, up to 512 KiB) or remove it at any time. Skribly ID validates the image format and publishes its URL in the OIDC `picture` claim, so Skribly Hub and Skribly Tracker show the same avatar in their navigation rail after sign-in.

The sticky sidebar on the account page also lists the Skribly apps directory (Hub, Tracker, Docs, Status and Trust) with short descriptions and direct links to documentation.

## When something goes wrong

Every error page of Skribly ID, the Tracker and Hub says what happened, what to do next, and has a small **i** link to its section of the [error reference](/account/errors/), which explains each error in more detail.

<Clip id="account-error-help" />

## Hosting Skribly yourself \{#self-hosting\}

When you run Skribly ID and the apps on your own server, register the Tracker and Hub in `OIDC_CLIENTS` of Skribly ID with `"first_party": true` and `"organisations": "member"`. Each then learns of every organisation of the person who signs in, so anyone who creates an organisation can use them with no change to the server. An entry with a list of organisation ids instead lets in only those organisations.
