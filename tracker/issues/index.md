# Work with issues

> The issue list of Skribly Tracker - filters, saved views, groups and columns, keyboard shortcuts, changing many issues at once, CSV export, relations, linked code and the history of changes.

The list is where most of the work on issues happens. **All issues** in the sidebar shows the issues of every project you see; the **List** tab of a project shows its own. Both have the same filters, the same keys and the same bar for changing many issues at once.

![The issue list of a sample project with three issues picked and a bar under it that changes their status, assignee, priority, version or type](../../../assets/screens/tracker-list.webp)

## Find issues

The row above the list filters by text, status, assignee and type. **Status** can be a status of the project, or *Open*, *Closed* and *All*. The filters that are on stand below as chips: press one to take it off, or **Clear all**. The number of issues and the sums of their estimates and logged hours stand above the table and follow the filters. In a project with subprojects, **With subprojects** adds the issues of the active projects below.

A search from the top bar opens the same list and shows up to three matching [wiki pages](/tracker/projects/#keep-a-wiki) above it.

**More filters** opens the rest: the version, the priority, the label and, in the list of one project, its custom fields, and beside them how the list looks:

| Setting | What you can choose |
| --- | --- |
| **Sort by** | Recently updated, newest, priority, due date or key, each in both directions, and in the list of one project each custom field of that project. A click on a column heading does the same. |
| **Group by** | Project, type, status, priority, assignee or version. Each group shows its own sums. |
| **Columns** | Project, type, status, priority, assignee, reporter, version, progress, start date, due date, estimate, spent, created and updated |

The address of the page holds all of it, so you can send a filtered list as a link.

### Saved views

**Save view** keeps the filters, the sorting, the group and the columns under a name. The view then waits above the list as one click. A view is yours until you choose **Share with everyone**; a shared view is seen by the whole organisation. **Show it in every project** makes one view work in the list of each project. Deleting a view never changes an issue.

## Use the keyboard

Move into the list with <kbd>Tab</kbd> or a click, then use these keys. The **?** button above the list shows them too.

| Key | What it does |
| --- | --- |
| <kbd>J</kbd> and <kbd>K</kbd> | Go to the next and the previous issue |
| <kbd>→</kbd> and <kbd>←</kbd> | Show and hide the subtasks of an issue |
| <kbd>Enter</kbd> | Open the issue |
| <kbd>E</kbd> | Edit the issue |
| <kbd>S</kbd> | Change the status |
| <kbd>A</kbd> | Change the assignee |
| <kbd>X</kbd> | Pick the issue, or clear the pick |

A right click on a row opens its menu: open, open in a new tab, edit, change the status or the assignee, pick, and copy the link.

## Change many issues at once

1. Pick the issues with the boxes at the start of the rows, or all of them with **Pick all on this page**. Hold <kbd>Shift</kbd> to pick everything between two rows.
2. A bar appears under the list with the number of picked issues. Choose the new status, assignee, priority, version or type.
3. The bar counts the saved issues. When one cannot be changed, for example because another issue blocks it, the rest are still saved and the message names the one that was not.

Status and version belong to a project, so they can be changed only when all the picked issues come from one project. Viewers do not see the boxes.

## Export to CSV

**Export CSV** above the list saves the issues that match the current filters, in their current order, up to 5,000 of them. For more, narrow the filters and export twice, or use the [data export](/tracker/export/).

## Import from CSV

**Import CSV** beside it creates issues from a file: one exported from Skribly Tracker, one from Redmine, or a spreadsheet of your own saved as CSV. People who may only view do not see it.

1. Choose the file or drop it on the page. It takes up to 2,000 rows, 100 columns and 2 MB, in UTF-8 or Windows-1250, and finds out by itself whether commas, semicolons or tabs separate the cells. The first row holds the headings.
2. Check what each column holds. Known headings, in English and Polish, are matched already. Choose a project for the file, or the column that names it.
3. Read the check. It shows the first rows as they were read and names every row with a problem, its number and the reason.
4. Press **Import issues**. Keep the page open until it ends; **Stop** ends it after the row in progress.

Nothing is written before step 4. The import never creates a missing person, label, version or status: it tells you which name it does not know. Rows left out can be downloaded with their reasons, corrected and imported as a file of their own.

A row can name its parent by a key of the Tracker or by the key of another row in the file. Relations, comments, watchers and logged time are not imported, and existing issues are not changed.

## Which status may follow which

By default an issue may go from any status to any other. In the settings of a project a manager or an administrator can limit that for each issue type under **Moves between statuses**.

1. Turn on **Limit the moves of this type**.
2. Choose a starting point: **One step at a time**, **Allow everything** or **Clear all**.
3. Tick the moves you want in the table and press **Save the moves**. The page points out a status that nothing leads to and one with no way out.

The rules hold for everyone, for the REST API and for agents too. On the board an issue that may not move stays where it is and the board says why. A new issue may still start in any status.

## Subtasks and trees

An issue can have subtasks, and they can have their own, up to 10 levels. In the list a parent folds and unfolds its subtasks, and **Fold all** closes every tree on the page. On the issue itself **Whole tree** adds up what lies below it: how many issues are closed, the progress, the estimate, the logged hours and the planned dates.

To add several subtasks in a row, write a title under **Subtasks** and press <kbd>Enter</kbd>; the field stays ready for the next one.

## Related issues

**Related issues** joins two issues of the organisation, also from different projects. Write a key or a few words of the title to find the other one.

| Relation | What it does |
| --- | --- |
| **Related to** | Says that the two belong together |
| **Duplicates**, **Duplicated by** | Closing an issue closes the open issues that duplicate it |
| **Blocks**, **Blocked by** | An issue cannot be closed while an issue that blocks it is open |
| **Precedes**, **Follows** | One comes after the other, with a delay in days if you set one. The [Gantt chart](/tracker/planning/#gantt-chart) draws it as a line, and when the dates of the first one change, the ones behind it [move along](/tracker/planning/#issues-that-follow-each-other). |
| **Copied to**, **Copied from** | Shows where an issue was copied from |

A relation shows on both issues and can be removed from either. Adding or removing one needs the right to write in both projects.

## Linked code

The **Code** panel of an issue lists its branches, commits and pull requests. Paste an address to link one. A coding agent that works on the issue can link its work by itself, through the [REST API](/tracker/rest-api/) or MCP. See [The work graph](/tracker/work-graph/).

## Work of agents

**Agent sessions** shows which coding agents worked on the issue, with their state and plan. You can answer an agent that waits from there: see [Follow and answer an agent](/tracker/mission-control/). **Work record** beside it opens the page where you see the checks, the questions and the cost, and accept or return the work. See [Review the work of agents](/tracker/agent-work/).

## History

Every change is kept with its author and time, and the history opens on the newest one. For a changed description, **Show the change** opens the removed and the added lines, with the number of added and removed lines on the button. A very long change is kept from its beginning only, and the history says so. When an issue moved because it follows another one, its history names that one.

## Read next

- [Plan versions and time](/tracker/planning/)
- [Projects, members and wiki](/tracker/projects/)
- [Follow and answer an agent](/tracker/mission-control/)
- [Review the work of agents](/tracker/agent-work/)
- [REST API guide](/tracker/rest-api/)
- [Export your data](/tracker/export/)
