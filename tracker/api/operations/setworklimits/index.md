# Set or lift the monthly limits of agent work in a project, as a person

> Only a person signed in to the Tracker who may change the settings of the project: every bearer token answers 403, because an agent may hold it and must not raise its own limit. Both limits are replaced; null lifts one.

`PUT /api/v1/projects/{project}/work-limits`

Operation `setWorkLimits`, group Agents. Sign-in: bearerAuth.

## Parameters

| Name | In | Required | Type | Description |
| --- | --- | --- | --- | --- |
| `project` | path | yes | string | Project key such as WEB, or numeric id. |
| `Idempotency-Key` | header | no | string | A key of 1 to 255 visible ASCII characters, sent as a Structured Field String (a UUID v4 is recommended). A retry with the same key and payload within 72 hours answers what the first request answered; the same key with another payload answers 422. |

## Request body

- `application/json`, required: SetWorkLimitsInput

## Answers

- `200` OK: `application/json` WorkLimitsEnvelope
- `400` A malformed Idempotency-Key: `application/json` Error, `application/problem+json` Problem
- `401` Missing or invalid token: `application/json` Error, `application/problem+json` Problem
- `403` The role or the token's abilities do not allow it: `application/json` Error, `application/problem+json` Problem
- `404` No such issue, project or attachment: `application/json` Error, `application/problem+json` Problem
- `409` A request with the same Idempotency-Key is still running: `application/json` Error, `application/problem+json` Problem
- `422` Invalid input: `application/json` Error, `application/problem+json` Problem

## Schemas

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

### SetWorkLimitsInput

```json
{
  "type": "object",
  "properties": {
    "amount": {
      "anyOf": [
        {
          "type": "object",
          "properties": {
            "micros": {
              "type": "integer",
              "exclusiveMinimum": 0,
              "maximum": 9007199254740991
            },
            "currency": {
              "type": "string",
              "pattern": "^[A-Z]{3}$"
            }
          },
          "required": [
            "micros",
            "currency"
          ]
        },
        {
          "type": "null"
        }
      ]
    },
    "runs": {
      "anyOf": [
        {
          "type": "integer",
          "exclusiveMinimum": 0,
          "maximum": 100000
        },
        {
          "type": "null"
        }
      ]
    }
  },
  "required": [
    "amount",
    "runs"
  ],
  "additionalProperties": false,
  "title": "Set the limits of agent work",
  "stability": "experimental"
}
```

### WorkLimits

```json
{
  "type": "object",
  "properties": {
    "amount": {
      "anyOf": [
        {
          "type": "object",
          "properties": {
            "micros": {
              "type": "integer",
              "exclusiveMinimum": 0,
              "maximum": 9007199254740991
            },
            "currency": {
              "type": "string",
              "pattern": "^[A-Z]{3}$"
            }
          },
          "required": [
            "micros",
            "currency"
          ]
        },
        {
          "type": "null"
        }
      ]
    },
    "runs": {
      "anyOf": [
        {
          "type": "integer",
          "exclusiveMinimum": 0,
          "maximum": 100000
        },
        {
          "type": "null"
        }
      ]
    },
    "month": {
      "type": "string",
      "pattern": "^[0-9]{4}-(0[1-9]|1[0-2])$"
    },
    "used": {
      "type": "object",
      "properties": {
        "runs": {
          "type": "integer",
          "minimum": 0,
          "maximum": 9007199254740991
        },
        "amounts": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "currency": {
                "type": "string"
              },
              "micros": {
                "type": "integer",
                "minimum": 0,
                "maximum": 9007199254740991
              }
            },
            "required": [
              "currency",
              "micros"
            ]
          }
        },
        "unpriced": {
          "type": "integer",
          "minimum": 0,
          "maximum": 9007199254740991,
          "description": "Entries of the source api whose price is not known: no limit counts them."
        }
      },
      "required": [
        "runs",
        "amounts",
        "unpriced"
      ]
    },
    "state": {
      "type": "string",
      "enum": [
        "open",
        "near",
        "reached"
      ]
    },
    "passes": {
      "type": "integer",
      "minimum": 0,
      "maximum": 9007199254740991,
      "description": "Runs a person let start above the limit and that have not started yet."
    }
  },
  "required": [
    "amount",
    "runs",
    "month",
    "used",
    "state",
    "passes"
  ],
  "title": "Monthly limits of agent work in a project",
  "stability": "experimental"
}
```

### WorkLimitsEnvelope

```json
{
  "type": "object",
  "properties": {
    "data": {
      "$ref": "#/components/schemas/WorkLimits"
    }
  },
  "required": [
    "data"
  ]
}
```
