# Plan versions and time

> Planning in Skribly Tracker - versions and the roadmap, the Gantt chart, the calendar, logging time with a timer and the time report with its CSV export.

A project has three planning views beside its board and list: **Roadmap**, **Gantt** and **Calendar**. They all read the same few fields of an issue: its version, start date, due date, estimate and progress. The hours of the organisation are in **Time tracking**.

## Versions and the roadmap

A version is something the project wants to reach by a date, such as a release or a stage. The **Roadmap** tab shows each one with its dates, its issues, the share of the work that is done, the estimate and the logged hours.

![The roadmap of a sample project with two versions, each with its dates, a progress bar and a table of its issues](../../../assets/screens/tracker-roadmap.webp)

1. A manager of the project or an administrator opens **Roadmap** and fills in **New version**: a name, a description, a start and a due date.
2. Choose the version on the issues it should bring, one by one or [many at once](/tracker/issues/#change-many-issues-at-once). **New issue** in a version creates an issue already planned for it.
3. When the work is finished, change the state of the version to *Closed*. It moves to **Closed versions** at the end of the page.

| State | What it means |
| --- | --- |
| *Open* | Issues can be planned for it |
| *Locked* | It keeps its issues and takes no new ones |
| *Closed* | It is finished and leaves the main part of the roadmap |

Only a version without issues can be deleted. The roadmap also counts the open issues that are in no version, so nothing is forgotten. In a project with [subprojects](/tracker/projects/#put-a-project-under-another-one), **With subprojects** adds the versions of the active projects below.

## Gantt chart

The **Gantt** tab draws every issue with a start or a due date as a bar, grouped by version. The filled part of a bar is the progress, a diamond is the due date of a version, and the line across the chart is today. Weekends are shaded.

![The Gantt chart of a sample project over a quarter, with bars grouped under two versions and a red line on today](../../../assets/screens/tracker-gantt.webp)

- Choose **Six weeks**, **Quarter** or **Year**, and move with the arrows or **Today**.
- A line joins two issues when one has to wait for the other. It changes when the second one starts too early.
- A parent has a bar of its whole tree, from the first start to the last due date below it.
- **Show closed** adds the finished issues.

Open issues without a date are counted under the chart.

### Move an issue on the chart

Whoever may write in the project can change dates right on the chart:

- **Drag** a bar to move the whole issue, or one of its ends to change only the start or the due date.
- **Click** a bar to type both dates in a small form.
- **With the keyboard**, <kbd>←</kbd> and <kbd>→</kbd> move the bar, with <kbd>Shift</kbd> the due date and with <kbd>Alt</kbd> the start date. <kbd>Enter</kbd> saves and <kbd>Esc</kbd> puts it back.

When other issues have to move too, the chart names them before anything is saved, and you choose **Save** or **Cancel**. After the save, **Undo** puts the dates back. The bar of a parent cannot be dragged, because its days come from the issues below it.

### Issues that follow each other

An issue that [follows](/tracker/issues/#related-issues) another one starts after that one ends. When the first one moves later, the issues behind it that would now start too early move to the first day after its end, with their delay counted and their length kept, down the whole chain. This happens wherever the date changes: on the chart, on the issue or through the REST API.

- A following issue never moves earlier by itself.
- A closed issue stays, and so does one in a project you cannot change.
- The history of every moved issue names the one it follows.
- A change that would move more than 200 issues is refused. Move them in smaller steps.

## Calendar

The **Calendar** tab shows one month. An issue stands on the day it starts and on the day it is due, and a version on its due date. The icon says which of them it is, and an overdue issue has a red outline.

![A month in the calendar of a sample project, with issues on the days they start and are due](../../../assets/screens/tracker-calendar.webp)

## Log time

Open an issue, or go to **Time tracking** in the sidebar and choose the issue there, and use **Log time**: hours, date, activity and a comment. Or press **Start the timer** when you begin and **Stop and fill in** when you finish; the timer fills in the hours and you check them before saving.

You can correct or delete your own entries, and managers of the project and administrators can correct everyone's. The history of the issue keeps what a changed or deleted entry said.

## Time report

**Time tracking** in the sidebar adds up the hours of the organisation, in the projects you see.

![The time report of a sample organisation over 90 days, with the totals and a table of hours by project and week](../../../assets/screens/tracker-time.webp)

| Setting | What you can choose |
| --- | --- |
| Period | 7, 30 or 90 days, this month, last month, this year, all time, or your own dates |
| Filters | Project, person and activity, **Only my time**, and **With subprojects** for a project that has some |
| **Group by** and **Then by** | Project, issue, person, activity or version, one or two levels |
| **Columns** | Days, weeks, months, only the total, or whatever fits the period |

**Export CSV** saves the entries of the report, the latest 20,000 of them. For more, choose a shorter period.

## Read next

- [Work with issues](/tracker/issues/)
- [Projects, members and wiki](/tracker/projects/)
- [REST API guide](/tracker/rest-api/)
- [Export your data](/tracker/export/)
