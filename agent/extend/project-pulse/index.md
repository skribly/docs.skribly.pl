# Example: project pulse

> A worked example of a Skribly Agent plugin built from a wish - a project helper that shows the branch and the changed files of one repository and writes a note of today's commits through git, with the wish, the files the agent writes, the review and the use.

The third example helps with one project: a status item shows its branch and how many files are changed, and a command writes a short note of today's commits. The plugin runs `git` with a list of arguments, so it needs no shell, and the path of the project is a setting in its own data folder. It follows the path of the [guide](/agent/extend/guide/).

## The wish

Press **Describe a new extension** and write:

```text
A project helper for one git repository whose folder is the "path" in data/project.json.
A status item "Project pulse" that shows the current branch and the number of changed files,
for example "main, 3 changed", by running the program git with -C and the path. A command
"Note today's work" that writes data/today.md with the commits since midnight and the short
status. Every git call stops after 10 seconds. When data/project.json is missing, say so in
the status item. Tests with node --test and a fake context, never the real git.
```

Name it `project-pulse`, pick the agent and press **Build**.

## What the agent builds

The manifest declares the data folder and `git`:

```json
{
  "name": "project-pulse",
  "displayName": "Project pulse",
  "version": "0.1.0",
  "description": "The branch and changes of one repository, and a note of today's commits.",
  "apiVersion": "^1.0",
  "main": "index.mjs",
  "permissions": [
    { "kind": "files", "paths": ["data"], "write": true },
    { "kind": "commands", "programs": ["git"] }
  ],
  "contributes": {
    "statusItems": [{ "id": "pulse.state", "title": "Project pulse" }],
    "commands": [{ "id": "pulse.note", "title": "Note today's work" }]
  }
}
```

The code reads the project's path and asks git:

```js
const settings = async (context) => JSON.parse(await context.files.read('data/project.json'))

const git = async (context, folder, args) => {
  const result = await context.programs.run('git', ['-C', folder, ...args], { timeoutMs: 10000 })
  if (result.code !== 0) throw new Error(result.stderr.trim() || `git ${args[0]} failed`)
  return result.stdout
}

export default {
  activate(context) {
    return {
      statusItems: {
        'pulse.state': async () => {
          const project = await settings(context).catch(() => undefined)
          if (!project?.path) return 'Set "path" in data/project.json'
          const branch = (await git(context, project.path, ['branch', '--show-current'])).trim()
          const changed = (await git(context, project.path, ['status', '--porcelain'])).split('\n').filter(Boolean)
          return `${branch || 'detached'}, ${changed.length} changed`
        }
      },
      commands: {
        'pulse.note': async () => {
          const { path } = await settings(context)
          const commits = await git(context, path, ['log', '--since=midnight', '--format=- %h %s'])
          const status = await git(context, path, ['status', '--short'])
          const note = `# Today\n\n## Commits\n\n${commits || '- none yet\n'}\n## Not committed\n\n${status || 'nothing\n'}`
          await context.files.write('data/today.md', note)
        }
      }
    }
  }
}
```

## Review and enable

<Steps>

1. Under **Permissions**, the plugin asks for **Read and write files in** `data` and **Run programs without a shell** `git`.

2. Read the change and check that every git call is a reading one: `branch --show-current`, `status` and `log`.

3. Press **Run the plugin's tests**, then tick both permissions and press **Enable with the selected ones**.

</Steps>

## Use it

Write the project's folder into `extensions/project-pulse/data/project.json` of the data directory:

```json
{ "path": "/Users/you/code/transit-board" }
```

Under **Use the plugin**, **Project pulse** answers with the branch and the count, and **Note today's work** writes `data/today.md`.

<Aside type="caution">
git reads the settings of the repository it works in. Point the plugin only at your own projects, and read a change that adds another git command before you enable it again.
</Aside>

## Related pages

<CardGrid>
  <LinkCard title="Guide: extend the agent" href="/agent/extend/guide/" description="The path of every extension, a good wish and what a plugin can reach." />
  <LinkCard title="Example: draft statistics" href="/agent/extend/word-count/" description="A file tool with no permission but its own data folder." />
  <LinkCard title="Example: local notes summary" href="/agent/extend/local-summary/" description="A summary of your notes from a model on your computer." />
</CardGrid>
