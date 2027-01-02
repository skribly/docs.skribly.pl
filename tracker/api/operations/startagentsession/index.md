# Start an agent session on an issue; the person assigned stays the assignee

> The actor comes from the token: an installation token with `tracker.agent-sessions:write` or a person's token with the `write` ability. The session starts in the state `started` and sends `agent_session.started`. When the project has used up a monthly limit of agent work, the answer is 409 and nothing starts.

`POST /api/v1/issues/{issue}/agent-sessions`

Operation `startAgentSession`, group Agents. Sign-in: bearerAuth.

## Parameters

| Name | In | Required | Type | Description |
| --- | --- | --- | --- | --- |
| `issue` | path | yes | string | Issue key such as WEB-12 (case-insensitive), or numeric id. |
| `Idempotency-Key` | header | no | string | A key of 1 to 255 visible ASCII characters, sent as a Structured Field String (a UUID v4 is recommended). A retry with the same key and payload within 72 hours answers what the first request answered; the same key with another payload answers 422. |

## Request body

- `application/json`, required: StartAgentSessionInput

## Answers

- `201` Created: `application/json` AgentSessionEnvelope
- `400` A malformed Idempotency-Key: `application/json` Error, `application/problem+json` Problem
- `401` Missing or invalid token: `application/json` Error, `application/problem+json` Problem
- `403` The role or the token's abilities do not allow it: `application/json` Error, `application/problem+json` Problem
- `404` No such issue, project or attachment: `application/json` Error, `application/problem+json` Problem
- `409` A request with the same Idempotency-Key is still running: `application/json` Error, `application/problem+json` Problem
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

### AgentSessionEnvelope

```json
{
  "type": "object",
  "properties": {
    "data": {
      "$ref": "#/components/schemas/AgentSession"
    }
  },
  "required": [
    "data"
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

### StartAgentSessionInput

```json
{
  "type": "object",
  "properties": {
    "agent": {
      "type": "string",
      "enum": [
        "claude-code",
        "codex",
        "gemini",
        "cursor",
        "other"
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
    }
  },
  "required": [
    "agent"
  ],
  "title": "Start an agent session",
  "stability": "experimental"
}
```
