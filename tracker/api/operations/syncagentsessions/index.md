# The agent sessions of an issue changed and deleted after a sync point (delta sync, ADR 0064 and ADR 0066)

> Leave `since` out for the first load, which walks the whole list in pages with no deletions; then send the `syncId` of the last answer. `deleted` holds the ids of rows deleted after `since`; `more` is true while changes remain, and the client asks again at once. A `since` older than the 30 days of kept deletions answers 410 `sync-expired`: drop the copy and load in full. Each item is the whole session with its plan and its last activity; `deleted` holds session ids. A session changes whenever it starts, takes an activity entry, gets a new plan or finishes.

`GET /api/v1/sync/issues/{issue}/agent-sessions`

Operation `syncAgentSessions`, group Agents. Sign-in: bearerAuth.

## Parameters

| Name | In | Required | Type | Description |
| --- | --- | --- | --- | --- |
| `issue` | path | yes | string | Issue key such as WEB-12 (case-insensitive), or numeric id. |
| `since` | query | no | string |  |
| `limit` | query | no | integer |  |

## Answers

- `200` OK: `application/json` AgentSessionDelta
- `401` Missing or invalid token: `application/json` Error, `application/problem+json` Problem
- `404` No such issue, project or attachment: `application/json` Error, `application/problem+json` Problem
- `422` Invalid input: `application/json` Error, `application/problem+json` Problem

## Schemas

### AgentSession

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "string",
      "minLength": 1,
      "maxLength": 64
    },
    "issue_key": {
      "type": "string",
      "minLength": 1,
      "maxLength": 24
    },
    "project_id": {
      "type": "integer",
      "minimum": -9007199254740991,
      "maximum": 9007199254740991
    },
    "actor": {
      "type": "object",
      "properties": {
        "type": {
          "type": "string",
          "const": "agent"
        },
        "kind": {
          "type": "string",
          "enum": [
            "claude-code",
            "codex",
            "gemini",
            "cursor",
            "other"
          ]
        },
        "installation_id": {
          "anyOf": [
            {
              "type": "string",
              "minLength": 1
            },
            {
              "type": "null"
            }
          ]
        },
        "user_id": {
          "anyOf": [
            {
              "type": "integer",
              "minimum": -9007199254740991,
              "maximum": 9007199254740991
            },
            {
              "type": "null"
            }
          ]
        }
      },
      "required": [
        "type",
        "kind",
        "installation_id",
        "user_id"
      ],
      "description": "At least one of installation_id and user_id is set."
    },
    "state": {
      "type": "string",
      "enum": [
        "started",
        "working",
        "waiting",
        "finished",
        "failed"
      ]
    },
    "plan": {
      "maxItems": 50,
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string",
            "minLength": 1,
            "maxLength": 200
          },
          "state": {
            "type": "string",
            "enum": [
              "pending",
              "doing",
              "done"
            ]
          }
        },
        "required": [
          "title",
          "state"
        ]
      }
    },
    "activity": {
      "maxItems": 100,
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/AgentSessionActivity"
      }
    },
    "started_at": {
      "type": "string",
      "format": "date-time",
      "pattern": "^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"
    },
    "updated_at": {
      "type": "string",
      "format": "date-time",
      "pattern": "^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"
    },
    "finished_at": {
      "anyOf": [
        {
          "type": "string",
          "format": "date-time",
          "pattern": "^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"
        },
        {
          "type": "null"
        }
      ]
    },
    "outcome": {
      "anyOf": [
        {
          "type": "string",
          "enum": [
            "completed",
            "failed",
            "cancelled"
          ]
        },
        {
          "type": "null"
        }
      ]
    }
  },
  "required": [
    "id",
    "issue_key",
    "project_id",
    "actor",
    "state",
    "plan",
    "activity",
    "started_at",
    "updated_at",
    "finished_at",
    "outcome"
  ],
  "title": "Agent session",
  "description": "finished_at and outcome are set exactly when state is finished or failed, and the state failed goes with the outcome failed.",
  "stability": "experimental"
}
```

### AgentSessionActivity

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "string",
      "minLength": 1,
      "maxLength": 64
    },
    "kind": {
      "type": "string",
      "enum": [
        "message",
        "tool",
        "plan",
        "waiting",
        "handoff"
      ]
    },
    "text": {
      "type": "string",
      "minLength": 1,
      "maxLength": 65536,
      "description": "At most 65536 bytes of UTF-8 (64 KiB), counted in bytes, not characters."
    },
    "at": {
      "type": "string",
      "format": "date-time",
      "pattern": "^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"
    },
    "author": {
      "oneOf": [
        {
          "type": "object",
          "properties": {
            "type": {
              "type": "string",
              "const": "agent"
            }
          },
          "required": [
            "type"
          ]
        },
        {
          "type": "object",
          "properties": {
            "type": {
              "type": "string",
              "const": "person"
            },
            "user_id": {
              "type": "integer",
              "minimum": -9007199254740991,
              "maximum": 9007199254740991
            },
            "name": {
              "type": [
                "string",
                "null"
              ]
            }
          },
          "required": [
            "type",
            "user_id",
            "name"
          ]
        }
      ],
      "description": "Who wrote the entry: a person from their own sign-in, or an agent for whatever came with a token. Left out when it is not known.",
      "stability": "experimental"
    }
  },
  "required": [
    "id",
    "kind",
    "text",
    "at"
  ],
  "title": "Agent session activity",
  "stability": "experimental"
}
```

### AgentSessionDelta

```json
{
  "type": "object",
  "properties": {
    "items": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/AgentSession"
      }
    },
    "deleted": {
      "type": "array",
      "items": {
        "anyOf": [
          {
            "type": "string",
            "minLength": 1
          },
          {
            "type": "integer",
            "minimum": -9007199254740991,
            "maximum": 9007199254740991
          }
        ]
      }
    },
    "syncId": {
      "type": "string",
      "minLength": 1,
      "maxLength": 64,
      "pattern": "^[A-Za-z0-9_-]+$"
    },
    "more": {
      "type": "boolean"
    }
  },
  "required": [
    "items",
    "deleted",
    "syncId",
    "more"
  ]
}
```

### Error

```json
{
  "type": "object",
  "properties": {
    "message": {
      "type": "string"
    },
    "errors": {
      "type": "object",
      "propertyNames": {
        "type": "string"
      },
      "additionalProperties": {
        "type": "array",
        "items": {
          "type": "string"
        }
      }
    }
  },
  "required": [
    "message"
  ]
}
```

### Problem

```json
{
  "type": "object",
  "properties": {
    "type": {
      "default": "about:blank",
      "type": "string"
    },
    "title": {
      "type": "string"
    },
    "status": {
      "type": "integer",
      "minimum": 100,
      "maximum": 599
    },
    "detail": {
      "type": "string"
    },
    "instance": {
      "type": "string"
    },
    "message": {
      "type": "string"
    },
    "errors": {
      "type": "object",
      "propertyNames": {
        "type": "string"
      },
      "additionalProperties": {
        "type": "array",
        "items": {
          "type": "string"
        }
      }
    }
  },
  "required": [
    "title",
    "status"
  ],
  "additionalProperties": {},
  "title": "Problem details (RFC 9457)"
}
```
