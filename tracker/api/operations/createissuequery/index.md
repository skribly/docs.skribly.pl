# Save a query of the issue list

> A name you already use in the same place answers 422 on `name`, a project that does not exist 422 on `project`.

`POST /api/v1/queries`

Operation `createIssueQuery`, group Issues. Sign-in: bearerAuth.

## Parameters

| Name | In | Required | Type | Description |
| --- | --- | --- | --- | --- |
| `Idempotency-Key` | header | no | string | A key of 1 to 255 visible ASCII characters, sent as a Structured Field String (a UUID v4 is recommended). A retry with the same key and payload within 72 hours answers what the first request answered; the same key with another payload answers 422. |

## Request body

- `application/json`, required: CreateIssueQueryInput

## Answers

- `201` Created: `application/json` IssueQueryEnvelope
- `400` A malformed Idempotency-Key: `application/json` Error, `application/problem+json` Problem
- `401` Missing or invalid token: `application/json` Error, `application/problem+json` Problem
- `403` The role or the token's abilities do not allow it: `application/json` Error, `application/problem+json` Problem
- `409` A request with the same Idempotency-Key is still running: `application/json` Error, `application/problem+json` Problem
- `422` Invalid input: `application/json` Error, `application/problem+json` Problem

## Schemas

### CreateIssueQueryInput

```json
{
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "minLength": 1
    },
    "project": {
      "anyOf": [
        {
          "type": "string",
          "minLength": 1,
          "maxLength": 10
        },
        {
          "type": "null"
        }
      ]
    },
    "shared": {
      "type": "boolean"
    },
    "view": {
      "type": "object",
      "properties": {
        "filters": {
          "type": "object",
          "properties": {
            "q": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "status": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "assignee": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "type": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "priority": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "label": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "version": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "subprojects": {
              "type": "string",
              "const": "1"
            },
            "custom_fields": {
              "type": "object",
              "propertyNames": {
                "type": "string",
                "pattern": "^[1-9]\\d{0,14}$"
              },
              "additionalProperties": {
                "type": "string",
                "minLength": 1,
                "maxLength": 200
              }
            }
          },
          "additionalProperties": false
        },
        "sort": {
          "anyOf": [
            {
              "type": "string",
              "enum": [
                "updated",
                "-updated",
                "created",
                "-created",
                "priority",
                "-priority",
                "key",
                "-key",
                "due",
                "-due"
              ]
            },
            {
              "type": "string",
              "pattern": "^cf_[1-9]\\d{0,14}$"
            },
            {
              "type": "string",
              "pattern": "^-cf_[1-9]\\d{0,14}$"
            }
          ]
        },
        "group": {
          "anyOf": [
            {
              "type": "string",
              "enum": [
                "project",
                "type",
                "status",
                "priority",
                "assignee",
                "version"
              ]
            },
            {
              "type": "null"
            }
          ]
        },
        "columns": {
          "maxItems": 64,
          "type": "array",
          "items": {
            "anyOf": [
              {
                "type": "string",
                "enum": [
                  "project",
                  "type",
                  "status",
                  "priority",
                  "assignee",
                  "reporter",
                  "version",
                  "progress",
                  "start",
                  "due",
                  "estimate",
                  "spent",
                  "created",
                  "updated"
                ]
              },
              {
                "type": "string",
                "pattern": "^cf_[1-9]\\d{0,14}$"
              }
            ]
          }
        }
      }
    }
  },
  "required": [
    "name",
    "view"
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

### IssueQuery

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "integer",
      "minimum": -9007199254740991,
      "maximum": 9007199254740991
    },
    "name": {
      "type": "string"
    },
    "project": {
      "anyOf": [
        {
          "type": "object",
          "properties": {
            "key": {
              "type": "string"
            },
            "name": {
              "type": "string"
            }
          },
          "required": [
            "key",
            "name"
          ]
        },
        {
          "type": "null"
        }
      ]
    },
    "shared": {
      "type": "boolean"
    },
    "owner": {
      "anyOf": [
        {
          "type": "object",
          "properties": {
            "id": {
              "type": "integer",
              "minimum": -9007199254740991,
              "maximum": 9007199254740991
            },
            "name": {
              "type": "string"
            }
          },
          "required": [
            "id",
            "name"
          ]
        },
        {
          "type": "null"
        }
      ]
    },
    "can_edit": {
      "type": "boolean"
    },
    "view": {
      "type": "object",
      "properties": {
        "filters": {
          "type": "object",
          "properties": {
            "q": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "status": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "assignee": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "type": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "priority": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "label": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "version": {
              "type": "string",
              "minLength": 1,
              "maxLength": 200
            },
            "subprojects": {
              "type": "string",
              "const": "1"
            },
            "custom_fields": {
              "type": "object",
              "propertyNames": {
                "type": "string",
                "pattern": "^[1-9]\\d{0,14}$"
              },
              "additionalProperties": {
                "type": "string",
                "minLength": 1,
                "maxLength": 200
              }
            }
          },
          "additionalProperties": false
        },
        "sort": {
          "anyOf": [
            {
              "type": "string",
              "enum": [
                "updated",
                "-updated",
                "created",
                "-created",
                "priority",
                "-priority",
                "key",
                "-key",
                "due",
                "-due"
              ]
            },
            {
              "type": "string",
              "pattern": "^cf_[1-9]\\d{0,14}$"
            },
            {
              "type": "string",
              "pattern": "^-cf_[1-9]\\d{0,14}$"
            }
          ]
        },
        "group": {
          "anyOf": [
            {
              "type": "string",
              "enum": [
                "project",
                "type",
                "status",
                "priority",
                "assignee",
                "version"
              ]
            },
            {
              "type": "null"
            }
          ]
        },
        "columns": {
          "anyOf": [
            {
              "type": "array",
              "items": {
                "anyOf": [
                  {
                    "type": "string",
                    "enum": [
                      "project",
                      "type",
                      "status",
                      "priority",
                      "assignee",
                      "reporter",
                      "version",
                      "progress",
                      "start",
                      "due",
                      "estimate",
                      "spent",
                      "created",
                      "updated"
                    ]
                  },
                  {
                    "type": "string",
                    "pattern": "^cf_[1-9]\\d{0,14}$"
                  }
                ]
              }
            },
            {
              "type": "null"
            }
          ]
        }
      },
      "required": [
        "filters",
        "sort",
        "group",
        "columns"
      ]
    },
    "created_at": {
      "type": "string",
      "format": "date-time",
      "pattern": "^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"
    },
    "updated_at": {
      "type": "string",
      "format": "date-time",
      "pattern": "^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"
    }
  },
  "required": [
    "id",
    "name",
    "project",
    "shared",
    "owner",
    "can_edit",
    "view",
    "created_at",
    "updated_at"
  ]
}
```

### IssueQueryEnvelope

```json
{
  "type": "object",
  "properties": {
    "data": {
      "$ref": "#/components/schemas/IssueQuery"
    }
  },
  "required": [
    "data"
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
