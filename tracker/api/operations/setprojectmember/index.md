# Add a person of the organisation to a project or change their role in it (admin)

> A manager of the project may as well. `id` is the id of the person; one who is not of the organisation answers 422 on `user`, a project that inherits its members 422 on `inherits`.

`PUT /api/v1/projects/{project}/access/members/{id}`

Operation `setProjectMember`, group Projects. Sign-in: bearerAuth (tracker.projects:admin).

## Parameters

| Name | In | Required | Type | Description |
| --- | --- | --- | --- | --- |
| `project` | path | yes | string | Project key such as WEB, or numeric id. |
| `id` | path | yes | integer | Numeric id. |
| `Idempotency-Key` | header | no | string | A key of 1 to 255 visible ASCII characters, sent as a Structured Field String (a UUID v4 is recommended). A retry with the same key and payload within 72 hours answers what the first request answered; the same key with another payload answers 422. |

## Request body

- `application/json`, required: SetProjectMemberInput

## Answers

- `200` OK: `application/json` ProjectAccessEnvelope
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

### ProjectAccess

```json
{
  "type": "object",
  "properties": {
    "visibility": {
      "type": "string",
      "enum": [
        "organisation",
        "members"
      ]
    },
    "inherits": {
      "type": "boolean"
    },
    "inherited_from": {
      "anyOf": [
        {
          "type": "object",
          "properties": {
            "id": {
              "type": "integer",
              "minimum": -9007199254740991,
              "maximum": 9007199254740991
            },
            "key": {
              "type": "string"
            },
            "name": {
              "type": "string"
            }
          },
          "required": [
            "id",
            "key",
            "name"
          ]
        },
        {
          "type": "null"
        }
      ]
    },
    "members": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/ProjectMember"
      }
    }
  },
  "required": [
    "visibility",
    "inherits",
    "inherited_from",
    "members"
  ]
}
```

### ProjectAccessEnvelope

```json
{
  "type": "object",
  "properties": {
    "data": {
      "$ref": "#/components/schemas/ProjectAccess"
    }
  },
  "required": [
    "data"
  ]
}
```

### ProjectMember

```json
{
  "type": "object",
  "properties": {
    "user": {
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
        "email": {
          "type": "string"
        },
        "role": {
          "type": "string",
          "enum": [
            "admin",
            "member",
            "viewer"
          ]
        }
      },
      "required": [
        "id",
        "name",
        "email",
        "role"
      ]
    },
    "role": {
      "type": "string",
      "enum": [
        "manager",
        "contributor",
        "reader"
      ]
    }
  },
  "required": [
    "user",
    "role"
  ]
}
```

### SetProjectMemberInput

```json
{
  "type": "object",
  "properties": {
    "role": {
      "type": "string",
      "enum": [
        "manager",
        "contributor",
        "reader"
      ]
    }
  },
  "required": [
    "role"
  ]
}
```
