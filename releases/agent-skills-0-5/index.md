# agent-skills 0.5

> agent-skills 0.5.0: 60 skills, three of them new - prove-tests, vet-dependency and agent-config-audit - a comparison of the installed skills with their source, and stricter guard hooks.

agent-skills 0.5.0 adds three skills that check what a coding agent tends to get wrong: tests that prove nothing, package names that do not exist and agent settings that allow too much. It also compares the skills you have installed with their source, and it closes gaps in the guard hooks.

It is release train 0.5. `@skribly/core` and `@skribly/ui` follow a later train, so core 0.3.0 and ui 0.3.0 go with it; see [Compatibility](/reference/compatibility/).

| | |
| --- | --- |
| Version | 0.5.0 (22 December 2026) |
| Before | 0.4.0 |
| Skills | 60 (57 in 0.4.0) |
| Requirements | `git` and Node.js 20 or newer |
| Licence | MIT |

## Install and update

```bash
# A first install
npx github:skribly/agent-skills install --target all

# From a clone: the newest release tag, then every install follows
agent-skills update

# The new skills in an existing install
agent-skills install --skills prove-tests,vet-dependency,agent-config-audit
```

An update refreshes the skills an install already has, so the last line adds the new ones. [Updates](/skills/updates/) covers npx and the plugins.

## New skills

- **[`prove-tests`](/skills/skill/prove-tests/)** shows that the tests of a change can fail. Its script runs them in a temporary copy with the change, where they must pass, and without it, where they must fail. With `--each` it takes the changed pieces out one at a time and names those no test notices. The working tree is never written to. `task` and `review` call it when a change adds tests.
- **[`vet-dependency`](/skills/skill/vet-dependency/)** checks a package before it is installed. It looks the name up in npm, PyPI or Packagist and in OSV.dev: whether it exists, its age, downloads, malicious or vulnerable versions, look-alike names, install scripts, deprecation and licence. The answer is OK, ASK or STOP. `--diff` checks the packages a branch added.
- **[`agent-config-audit`](/skills/skill/agent-config-audit/)** reads the agent configuration of a repository: MCP servers, permissions, hooks and the size of the instruction files. It reports secrets written in a file, servers without a fixed version, plain HTTP and rules that allow everything, each with a fix.

## Added

- **`agent-skills audit`** lists every install with its source and version and says whether it changed since. With a folder or a repository, `agent-skills audit <path|repo>` compares the installed skills with it and lists what is modified, added or missing.
- **`agent-skills doctor`** warns when a `CLAUDE.md` with its own text hides `AGENTS.md` from Claude Code, and names the fix.
- **`agent-skills eval --live`** runs the test cases of a skill with it and without it, now also with Gemini CLI, and writes the pass rate and the token difference to a file. Only a person can start it, after it shows an estimate.
- **The coding agent of `templates/ci/` on your own server**: a small container that takes labelled GitHub issues and opens draft pull requests. Nothing merges on its own.
- **`project` in Polish**: the detection of the project profile speaks Polish with `--lang pl`.

## Fixed

- The guard hook checks every `rm` of a command line, not only the first, starts from a folder with a space in its path, and refuses an empty call or a command too long to read.
- A `skills-lock.json` or a project settings file that is a symbolic link is refused, so a link in a repository cannot make the installer write outside the project.
- On Windows the delete guard compares folders in their real, long form, so it no longer takes the project for a folder outside itself.
- Dates in new ADRs, lessons and reports are the local day, not the UTC day.

Every visible change is listed in the [Changelog](/changelog/), and the full list is in the [release on GitHub](https://github.com/skribly/agent-skills/releases/tag/v0.5.0).
