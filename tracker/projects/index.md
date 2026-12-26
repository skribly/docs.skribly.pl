# Projects, members and wiki

> Who sees a project in Skribly Tracker and what they may do there, how subprojects work, and how to keep a wiki with versions beside the issues.

A project is open to the whole organisation until you say otherwise. This page is about the three things that make a project more than a list of issues: the people who may see it, the projects below it and its wiki. All of it came with Tracker 0.6.0.

## Choose who sees a project

1. Open the project and go to **Settings**. The tab is there for the managers of the project and for the administrators of the organisation.
2. In **Members and access** turn on **Only members see this project**, and press **Save access**.
3. Add the people under **Members**: choose a person and a role, then press **Add member**.

For everybody else the project does not exist. Its addresses answer 404, and it is missing from lists, counts, search, time reports, exports, the inbox, the REST API and the MCP tools. Administrators of the organisation always see every project. When nobody is on the list, they are the only ones who do.

## Give a person a role

| Role | What it can do in the project |
| --- | --- |
| **Reader** | Reads |
| **Contributor** | Also writes issues, comments, logged time and wiki pages |
| **Manager** | Also changes the settings, the workflow, the versions and the members, and what other people wrote |

- In an open project a person who is not on the list works as a contributor. A role on the list replaces that, so a listed reader only reads.
- The role in the organisation is the upper bound: a viewer of the organisation only reads, whatever the project says.
- Creating, archiving, restoring and moving a project, and the webhooks, stay with the administrators.
- An issue can be assigned only to somebody who sees its project.

## Remove a person

Press **Remove** beside the person and confirm. They lose their role, and the whole project when only members see it. Two things stay for a while: issues assigned to them stay assigned until somebody changes that, and the copy of the issue list their browser keeps for offline use lasts until it next reaches the Tracker, at most 24 hours.

## Put a project under another one

An administrator chooses the **Parent project** in the form of a new project or in the settings of an existing one. Projects lie at most five levels deep.

- The page of all projects is a tree, and a subproject shows its place above its name.
- The **Overview** tab of a project lists its subprojects with their open issues, next to the charts of issues created and closed per week and of open issues by status.
- **With subprojects** in the issue list, on the board, on the roadmap and in the time report takes in the active projects below. It is off until you turn it on.
- On the board, columns with the same name and category become one. A card moves only to a status its own project has.
- Archiving a project leaves its subprojects active. An archived project takes no new ones.

### Who sees a subproject

A subproject follows the project above it: whoever sees that one sees the subproject too, in the same role. To give it a list of its own, turn off **Same access as** the project above; the new list starts as a copy. Turning the switch on again deletes that list. A project that is moved keeps the access it had, so a move never opens a hidden project.

## Keep a wiki

The **Wiki** tab of a project is for what outlives a single issue: decisions, instructions and how the team works. Everyone who sees the project reads it, and everyone who may create issues in it writes it.

1. Press **New page**, or **Write the first page** in an empty wiki.
2. Give it a title and write the text in Markdown. **Preview** shows how it will look.
3. Choose the **Page above** if it belongs under another one. Pages lie at most six levels deep.
4. Say **What you changed** if you like, and save.

`[[Page title]]` links to another page, and `[[Page title|your words]]` does so under your own words. When there is no such page yet, the link opens a new one. The key of an issue, such as `WEB-12`, becomes a link by itself.

A search from the top bar shows up to three matching wiki pages above the issues.

### Compare and restore versions

Every saved text is a version with its author and time. **History** lists them: choose two and press **Compare** to see them line by line. **Restore this version** brings an old text back as a new version, so nothing in between is lost.

### When two people edit the same page

If somebody saves the page while you are writing, your save is refused and your text stays in the form. You can look at what they changed, go on with your text on top of their version, or drop yours and load theirs.

### Delete a page

The person who made a page, a manager of the project or an administrator can delete it. All its versions go with it for good, and the pages below it move one level up. The start page can go only after another page takes its place.

## Read next

- [Work with issues](/tracker/issues/)
- [Review the work of agents](/tracker/agent-work/)
- [API and webhook limits](/tracker/limits/)
