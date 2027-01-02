# Sign-in and account errors

> Every error of signing in, signing up and organisations in Skribly ID, Skribly Tracker and Skribly Hub - what it means, why it happens and how to fix it.

The error pages of Skribly ID, the Tracker and Hub have a small **i** link that opens the section of this page about that error. Each section says what the error means, why it happens and how to fix it. For how accounts and organisations work, read [Account and organisation](/account/).

## Signing in to an app

### No access {#no-access}

**What it means.** You signed in to Skribly ID, but the app found no organisation of yours it can open.

**Why.** Every app works inside an organisation, and a new account belongs to none. It also happens when you were removed from your last organisation.

**How to fix it.** Choose **Create your organisation** on the error page: Skribly ID makes an organisation with you as its owner and sends you back to the app, which lets you in. Or ask the owner or an admin of your team's organisation to invite you. If you meant to use another account, choose **Sign in with another account**. See [Create an organisation](/account/#create-organisation).

### Sign-in failed {#sign-in-failed}

**What it means.** The sign-in through Skribly ID started but did not finish.

**Why.** The sign-in took longer than ten minutes, it was started in another tab or browser, cookies are blocked for the app, or the app could not check the answer of Skribly ID.

**How to fix it.** Choose **Try again** and finish the sign-in in the same tab. If it keeps failing, allow cookies for the app and for id.skribly.pl.

### Skribly ID cannot be reached {#id-unavailable}

**What it means.** The app could not talk to Skribly ID.

**Why.** Skribly ID or the network between them is down for a moment, or the app's connection to it is being set up.

**How to fix it.** Wait a minute and choose **Try again**. If it lasts, check the status of the services or tell the person who runs the server.

### Access denied {#access-denied}

**What it means.** The app asked for access and did not get it.

**Why.** You chose **Deny** on the screen of Skribly ID that asks to allow access, or Skribly ID refused the request.

**How to fix it.** Choose **Try again** and allow access when you are asked. You can see and revoke the apps you let in on your account page, under **Apps you let in**.

### Too many attempts {#too-many-attempts}

**What it means.** Too many tries came in a short time, so the next ones wait.

**Why.** Wrong passwords, mailed links or invitations asked for many times. The limit protects your account from guessing.

**How to fix it.** Wait the minutes the message names, then try again. If you forgot the password, use **Forgot your password?** instead of guessing.

## Signing in at Skribly ID

### Wrong e-mail address or password {#wrong-credentials}

**What it means.** No account matches this e-mail address and password.

**Why.** A typo, another address, or an account made with Google or Microsoft, which has no password until you set one.

**How to fix it.** Check the address and the password. Choose **Forgot your password?** to set a new one with a mailed link, or sign in with Google or Microsoft if that is how you made the account.

### The sign-in has expired {#session-expired}

**What it means.** The sign-in page you used is no longer valid.

**Why.** It was open too long, it was already used, or you went back to it in the browser history.

**How to fix it.** Go back to the app and start the sign-in again. Your account page at id.skribly.pl always works on its own.

### The form came from elsewhere {#form-origin}

**What it means.** Skribly ID refused a form that was not sent from its own sign-in page.

**Why.** A browser extension, a proxy or another website sent the form. The check protects you from forms another site fills in for you.

**How to fix it.** Open the app again and sign in on the page of id.skribly.pl itself. Turn off extensions that fill in or resend forms if it repeats.

### The second step failed {#second-step-failed}

**What it means.** The code of your authenticator app or the recovery code was wrong, was already used, or too many wrong codes came in.

**Why.** The code changes every 30 seconds, the clock of the phone is off, or a recovery code was used before.

**How to fix it.** Enter the newest code, or one of your unused recovery codes. After too many wrong codes, sign in again from the start. With a passkey, choose **Sign in with a passkey**.

### Google or Microsoft sign-in failed {#federated-failed}

**What it means.** Signing in with Google or Microsoft did not finish.

**Why.** You cancelled it at the provider, it took too long, or the provider's answer could not be checked.

**How to fix it.** Try again, or sign in with your e-mail address and password.

### The provider did not confirm the address {#federated-unvouched}

**What it means.** Google or Microsoft did not confirm that the e-mail address of that account is yours, so it cannot make or open a Skribly account by itself.

**Why.** Some Microsoft accounts carry an address their holder never proved. Taking such an address could let someone else take over an account.

**How to fix it.** Create the account with your e-mail address instead (a mailed link proves it), then sign in with the password and tick the box that links the provider. After that, the provider's button signs you in.

### The request was refused {#request-refused}

**What it means.** Skribly ID refused the request of an app; the page shows an error code.

**Why.** The app is not registered, its return address does not match, the request was changed on the way, or the app's set-up is wrong.

**How to fix it.** Go back to the app and start again. If the same code comes back, tell the person who runs the app and give them the error code.

## Creating an account

### The account was not created {#sign-up-failed}

**What it means.** Skribly ID could not make the account.

**Why.** The name was empty or longer than 200 characters, an account with the address appeared in the meantime, or the sign-in with the provider was no longer valid.

**How to fix it.** Start again from **Create an account**. If you already have an account, sign in instead.

### The password is too short or too long {#weak-password}

**What it means.** The password was refused before anything was saved.

**Why.** A password has 12 to 1024 characters.

**How to fix it.** Choose a longer password. A few words you remember make a good one.

### An account with this address exists {#account-exists}

**What it means.** The address you used already has a Skribly account.

**Why.** You made it before, or someone invited you and you finished the invitation.

**How to fix it.** Sign in. If you do not know the password, use **Forgot your password?**.

### Sign-up and other mail are not available {#mail-off}

**What it means.** Skribly ID cannot send mail right now, so the links for sign-up, password reset and address confirmation are off, and an invitation is made without a mail.

**Why.** The server that runs Skribly ID has no mail service set up yet.

**How to fix it.** Create the account with Google or Microsoft, which need no mail, or come back later. An invitation still works: copy its link on the organisation page and send it yourself. On your own server, set up the mail service of Skribly ID.

## Links from e-mail

### The link is no longer valid {#link-expired}

**What it means.** The link of a mail (sign-up, password reset, address confirmation or invitation) cannot be used.

**Why.** It works once and for a limited time (15 minutes for a mail of your own, the time the inviter chose for an invitation, at most 7 days), a newer link replaces the older one, and an owner or admin may have revoked the invitation.

**How to fix it.** Ask for a new link: start the sign-up or the password reset again, ask for a new confirmation on your account page, or ask the person who invited you for a new invitation.

### The invitation is for another address {#invitation-other-account}

**What it means.** You are signed in with an account whose address is not the one the invitation was sent to.

**Why.** An invitation made for an e-mail address belongs to that address, so nobody else can use a forwarded link. Only an open link, made without an address, works for any account.

**How to fix it.** Sign out, then sign in with the invited address, or create an account with it. Or ask for an invitation to the address of your account.

### You are already a member {#already-member}

**What it means.** The account is already a member of the organisation.

**Why.** The invitation was accepted earlier, or the person was added another way.

**How to fix it.** Nothing to do: open the app. To change the role, an owner or admin changes it on the organisation page of Skribly ID or Hub.

### Something went wrong {#something-went-wrong}

**What it means.** An unexpected error stopped the request; nothing was changed.

**Why.** A short failure of the server or of the connection.

**How to fix it.** Try again in a moment. If it repeats, tell the person who runs the server when it happened.

## Organisations and Hub

### The organisation was not created {#organisation-not-created}

**What it means.** Skribly ID did not make the organisation.

**Why.** The name was empty or longer than 200 characters, the short address held other characters than lower-case letters, digits and hyphens, or the server failed for a moment.

**How to fix it.** Enter a name of 1 to 200 characters and leave the short address empty or use only `a-z`, `0-9` and `-`, then try again.

### Too many new organisations {#too-many-organisations}

**What it means.** Skribly ID did not make the organisation, because your account made 5 organisations today.

**Why.** One account can make at most 5 organisations a day, so nobody can fill Skribly ID with empty organisations. The apps that ask Skribly ID for an organisation get the code `too_many_organisations` with this page as the error's type.

**How to fix it.** Try again tomorrow. To work with a team that already has an organisation, ask its owner or an admin to invite you instead.

### You are not an admin {#not-admin}

**What it means.** The page or form is only for the owner and the admins of the organisation.

**Why.** Your role in the organisation is member or viewer.

**How to fix it.** Ask the owner or an admin to do it, or to give you the admin role.

### The form was not valid {#form-invalid}

**What it means.** The form was refused before anything was sent to Skribly ID.

**Why.** A field was empty, too long or in the wrong format.

**How to fix it.** Check the fields and send the form again.

### A second step is needed {#second-factor-required}

**What it means.** Skribly ID asks owners and admins to sign in with a second step before they manage the organisation or make tokens.

**Why.** These actions change who can reach the organisation, so a password alone is not enough.

**How to fix it.** Add an authenticator app or a passkey on your account page at id.skribly.pl, sign out and sign in again with it.

### Not found {#not-found}

**What it means.** The organisation, person, invitation, app or token is not there for you.

**Why.** Someone removed it in the meantime, the link belongs to another organisation, or you are not a member of the organisation.

**How to fix it.** Open the page again to see the current list.

### The owner's role cannot change {#owner-role-locked}

**What it means.** Skribly ID refused to change the role of the organisation's owner or to remove the owner.

**Why.** Every organisation keeps its owner, so the owner's row on the organisation page has no controls, and the apps cannot change or remove that role either.

**How to fix it.** Change the roles of the other people instead. Moving the ownership is not available yet.

### The invitation was not created {#invitation-not-created}

**What it means.** Skribly ID did not make the invitation, so there is no link to copy.

**Why.** The form was not valid (a role other than admin, member or viewer, a time other than the ones offered, an e-mail address that is not one), or the server failed for a moment.

**How to fix it.** Check the role, the time and the address (or leave the address empty for an open link), then choose **Invite a person** again.

### An admin invitation needs an e-mail address {#admin-needs-email}

**What it means.** Skribly ID did not make the invitation, because it was for the admin role and had no e-mail address.

**Why.** An open link (one without an address) can make a person only a member or a viewer. Whoever has an open link can use it, so a link that made people admins could hand the organisation to anyone it reached. The apps that ask Skribly ID for an invitation get the code `admin_needs_email`.

**How to fix it.** Enter the e-mail address of the person who should become an admin, so only their account can use the link. Or choose **Member** or **Viewer** for an open link, and change the role on the organisation page after the person joins.

### The member was not changed {#member-not-changed}

**What it means.** The new role or the removal of a member was not saved.

**Why.** The person left the organisation or was removed by someone else in the meantime, or the server failed for a moment.

**How to fix it.** Open the organisation page again to see the current list, then try again.

### Access to Skribly ID ended {#access-expired}

**What it means.** Hub's access to Skribly ID for your session ended.

**Why.** The access lasts a short time and is renewed when you sign in.

**How to fix it.** Open the page again; if the error stays, sign out and sign in again.
