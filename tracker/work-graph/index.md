# The work graph

> How Skribly Tracker links an issue to branches, commits, pull requests, agent sessions and people, and how a person, a script or an agent adds and searches those links.

The work graph is what an issue is linked to: the branches, commits and pull requests made for it, agent sessions, people and other issues. It answers two questions: what was done for this issue, and which issues does this commit belong to.

It is experimental, so its calls may still change.

## Link code on the issue page

Paste the address of a pull request, a commit or a branch under **Code** and choose **Link**. The Tracker reads from the address what it is, for GitHub, GitLab, Gitea, Forgejo and Bitbucket. It never asks that server, so a private repository works too, and the state of a pull request is not shown.

Whoever may change the issue adds and removes links, and both are in its history. The same address twice is one link.

## Link it from a script or an agent

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-3/links" -d '{"kind": "pull_request", "pull_request_url": "https://github.com/acme/web/pull/12"}'
```

| Kind | Fields | What it links |
| --- | --- | --- |
| `branch` | `repository_url`, `branch_name` | A branch |
| `commit` | `repository_url`, `commit_sha` | A commit, 7 to 40 lowercase hexadecimal characters |
| `pull_request` | `pull_request_url` | A pull or merge request |
| `agent_session` | `target_id` | An agent session of any issue |
| `person` | `target_id` | A person of the organisation |
| `issue` | `target_id`, `relation` | Another issue, with `blocks` or `relates` |

- Sending the same thing again answers the link that is there, so an agent can send its commits as often as it likes.
- An address is stored without a user name, a password or a query.
- An issue holds at most 500 links.
- `GET /issues/{key}/links` lists them, and `DELETE /issues/{key}/links/{link}` removes one.

## Search the graph

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/graph/search?q=acme&kinds=commit,pull_request"
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/graph/nodes/issue/WEB-3"
```

`GET /graph/search` looks for issues by key and title, code by name and address, sessions by agent and people by name. It answers short references. `GET /graph/nodes/{kind}/{id}` then gives one of them with its links: for a commit, every issue it was linked to.

A search finds only what is in the projects you see. An app with an installation token finds only its own projects, and no people.

## Use it from an MCP client

The [MCP address](/tracker/rest-api/#mcp-tools) of the Tracker has three tools for the graph:

| Tool | What it does |
| --- | --- |
| `graph.search` | Finds issues, code, sessions and people |
| `graph.get-node` | Gives one of them with its links |
| `graph.add-link` | Links work to an issue, after you confirm |

## Read next

- [Follow and answer an agent](/tracker/mission-control/)
- [Work with issues](/tracker/issues/)
- [REST API guide](/tracker/rest-api/)
