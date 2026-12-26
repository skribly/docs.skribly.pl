# Change your password

> Needs the current password and a new one of at least 10 characters, sent twice. A wrong current password answers 422 on `current_password`.

`POST /api/v1/me/password`

Operation `changePassword`, group Account. Sign-in: bearerAuth.

## Request body

- `application/json`, required: ChangePasswordInput

## Answers

- `204` No content
- `401` Missing or invalid token: `application/json` Error, `application/problem+json` Problem
- `403` The role or the token's abilities do not allow it: `application/json` Error, `application/problem+json` Problem
- `422` Invalid input: `application/json` Error, `application/problem+json` Problem

## Schemas

### ChangePasswordInput

```json
{
  "type": "object",
  "properties": {
    "current_password": {
      "type": "string",
      "minLength": 1
    },
    "password": {
      "type": "string"
    },
    "password_confirmation": {
      "type": [
        "string",
        "null"
      ]
    }
  },
  "required": [
    "current_password",
    "password"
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
