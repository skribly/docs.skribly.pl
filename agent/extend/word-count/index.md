# Example: draft statistics

> A worked example of a Skribly Agent plugin built from a wish - a file tool that shows the word count and reading time of a Markdown draft in its own data folder, with the wish, the files the agent writes, the review and the use.

The first example is a file tool: a status item shows how many words a Markdown draft has and how long it takes to read, and a command saves the numbers to a file. It needs one permission, its own data folder, and nothing leaves your computer. It follows the path of the [guide](/agent/extend/guide/).

## The wish

Press **Describe a new extension** and write:

```text
A status item "Draft statistics" that shows the word count and the reading time (200 words
a minute) of the Markdown file data/draft.md, or a short hint when the file is missing. A
command "Save the draft statistics" that writes the word count, the number of headings and
the time to data/stats.json. Read and write only in data/. Tests with node --test and a fake context.
```

The name suggested from the wish is a few of its words; change it to `draft-stats`. Pick **Claude Code** or **Codex**, keep the time limit and the budget, and press **Build**.

## What the agent builds

The folder `extensions/draft-stats/` gets a plan, the manifest, the code, tests and a README. The manifest declares one permission and two items:

```json
{
  "name": "draft-stats",
  "displayName": "Draft statistics",
  "version": "0.1.0",
  "description": "Word count and reading time of data/draft.md.",
  "apiVersion": "^1.0",
  "main": "index.mjs",
  "permissions": [{ "kind": "files", "paths": ["data"], "write": true }],
  "contributes": {
    "statusItems": [{ "id": "draft.stats", "title": "Draft statistics" }],
    "commands": [{ "id": "draft.save", "title": "Save the draft statistics" }]
  }
}
```

The code reads the draft through `context.files`, which reaches only the declared folder:

```js
const words = (text) => text.split(/\s+/).filter(Boolean).length

export default {
  activate(context) {
    const draft = () => context.files.read('data/draft.md').catch(() => '')
    return {
      statusItems: {
        'draft.stats': async () => {
          const count = words(await draft())
          if (!count) return 'Put your draft in data/draft.md'
          return `${count} words, about ${Math.max(1, Math.round(count / 200))} min`
        }
      },
      commands: {
        'draft.save': async () => {
          const text = await draft()
          const headings = text.split('\n').filter((line) => line.startsWith('#')).length
          const stats = { words: words(text), headings, at: new Date().toISOString() }
          await context.files.write('data/stats.json', JSON.stringify(stats, null, 2))
        }
      }
    }
  }
}
```

Your agent's code will differ in detail; what counts is what the review page shows.

## Review and enable

<Steps>

1. Under **What it adds**, check that there is one **Status item** and one **Command**.

2. Under **Permissions**, the plugin asks for **Read and write files in** `data`. Tick it.

3. Read the files under **Changes since the last enable**, then press **Run the plugin's tests** and answer the question.

4. Press **Enable with the selected ones**.

</Steps>

## Use it

Copy a draft to `extensions/draft-stats/data/draft.md` in the app's data directory (**Settings → Updates → Data directory → Show**). Under **Use the plugin**, press **Draft statistics**: the answer, such as "1240 words, about 6 min", appears below the buttons. **Save the draft statistics** writes `data/stats.json`. A change of the draft is data, so the plugin stays enabled.

<Aside type="tip">
To count another file, press **Change this extension** and write the change, for example "also count the sentences". The result is a new state for you to review.
</Aside>

## Related pages

<CardGrid>
  <LinkCard title="Guide: extend the agent" href="/agent/extend/guide/" description="The path of every extension, a good wish and what a plugin can reach." />
  <LinkCard title="Example: local notes summary" href="/agent/extend/local-summary/" description="A summary of your notes from a model on your computer." />
  <LinkCard title="Example: project pulse" href="/agent/extend/project-pulse/" description="The branch and changes of one repository through git." />
</CardGrid>
