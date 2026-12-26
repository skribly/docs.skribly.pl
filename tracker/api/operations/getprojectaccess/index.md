# Who sees a project and with which role in it

> The visibility and the members in force: those of the project itself, or of the project above it when `inherits` is true. A project the caller may not see answers 404 here and on every other route.

`GET /api/v1/projects/{project}/access`

Operation `getProjectAccess`, group Projects. Sign-in: bearerAuth.

## Parameters

| Name | In | Required | Type | Description |
| --- | --- | --- | --- | --- |
| `project` | path | yes | string | Project key such as WEB, or numeric id. |

## Answers

- `200` OK: `application/json` ProjectAccessEnvelope
- `401` Missing or invalid token: `application/json` Error, `application/problem+json` Problem
- `404` No such issue, project or attachment: `application/json` Error, `application/problem+json` Problem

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
