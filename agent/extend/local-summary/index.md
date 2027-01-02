# Example: local notes summary

> A worked example of a Skribly Agent plugin built from a wish - a summary of your Markdown notes written by a model that runs on your computer through Ollama, with no network permission, with the wish, the files the agent writes, the review and the use.

The second example asks a language model for a summary of your notes, and the model runs on your computer. The plugin starts the `ollama` program with your notes as the prompt and saves the answer; it has no network permission, so the notes never leave the machine through it. It follows the path of the [guide](/agent/extend/guide/).

## Before you start

- Install [Ollama](https://ollama.com/) and pull a small model yourself, for example `ollama pull llama3.2:1b`. The plugin does not download anything.
- Check that `ollama run llama3.2:1b "Say hello"` answers in a terminal within a few seconds. A call of a plugin has 30 seconds, so a small model and short notes work best.

## The wish

Press **Describe a new extension** and write:

```text
A command "Summarise my notes" that reads data/notes.md, runs the program ollama with the
arguments run, llama3.2:1b and a prompt asking for five short bullet points about the notes
(at most 6000 characters of them), stops after 25 seconds and writes the answer to
data/summary.md. When ollama fails, log its error and fail with a plain message. A status
item "Last summary" that shows the first line of data/summary.md, or a hint when there is
none. No network permission. Tests with node --test and a fake context, never the real ollama.
```

Name it `notes-summary`, pick the agent and press **Build**.

## What the agent builds

The manifest declares the data folder and one program:

```json
{
  "name": "notes-summary",
  "displayName": "Notes summary",
  "version": "0.1.0",
  "description": "A summary of data/notes.md from a local model through Ollama.",
  "apiVersion": "^1.0",
  "main": "index.mjs",
  "permissions": [
    { "kind": "files", "paths": ["data"], "write": true },
    { "kind": "commands", "programs": ["ollama"] }
  ],
  "contributes": {
    "commands": [{ "id": "summary.make", "title": "Summarise my notes" }],
    "statusItems": [{ "id": "summary.last", "title": "Last summary" }]
  }
}
```

The code passes the prompt as one argument; the program never goes through a shell:

```js
const MODEL = 'llama3.2:1b'

export default {
  activate(context) {
    return {
      commands: {
        'summary.make': async () => {
          const notes = (await context.files.read('data/notes.md')).slice(0, 6000)
          const prompt = `Summarise these notes in five short bullet points:\n\n${notes}`
          const result = await context.programs.run('ollama', ['run', MODEL, prompt], { timeoutMs: 25000 })
          if (result.code !== 0) {
            context.log('error', result.stderr.slice(0, 500))
            throw new Error('The local model did not answer. Is Ollama running?')
          }
          await context.files.write('data/summary.md', `${result.stdout.trim()}\n`)
        }
      },
      statusItems: {
        'summary.last': async () => {
          const summary = await context.files.read('data/summary.md').catch(() => '')
          return summary.split('\n').find((line) => line.trim()) ?? 'No summary yet'
        }
      }
    }
  }
}
```

## Review and enable

<Steps>

1. Under **Permissions**, the plugin asks for **Read and write files in** `data` and **Run programs without a shell** `ollama`. There is no **Connect over https to**.

2. Read the change, then press **Run the plugin's tests**. The tests use a fake context, so they pass without Ollama.

3. Tick both permissions and press **Enable with the selected ones**.

</Steps>

## Use it

Put your notes in `extensions/notes-summary/data/notes.md` of the data directory. Under **Use the plugin**, press **Summarise my notes** and then **Last summary**: the first bullet point appears below the buttons, and the whole summary is in `data/summary.md`. When Ollama is not running, the call fails with the plugin's message and its log has the error.

<Aside type="note">
The model runs where Ollama runs. Keep Ollama on this computer and the summary stays local; the plugin itself has no way to reach the network. To try another model, pull it and press **Change this extension** with "use the model qwen2.5:1.5b".
</Aside>

## Related pages

<CardGrid>
  <LinkCard title="Guide: extend the agent" href="/agent/extend/guide/" description="The path of every extension, a good wish and what a plugin can reach." />
  <LinkCard title="Example: draft statistics" href="/agent/extend/word-count/" description="A file tool with no permission but its own data folder." />
  <LinkCard title="Example: project pulse" href="/agent/extend/project-pulse/" description="The branch and changes of one repository through git." />
</CardGrid>
