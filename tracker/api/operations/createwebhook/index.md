# Add a webhook (admin); the secret is returned once

`POST /api/v1/webhooks`

Operation `createWebhook`, group Webhooks. Sign-in: bearerAuth (tracker.webhooks:admin).

## Request body

- `application/json`, required: CreateWebhookInput

## Answers

- `201` Created: `application/json` CreatedWebhookEnvelope
- `401` Missing or invalid token: `application/json` Error, `application/problem+json` Problem
- `403` The role or the token's abilities do not allow it: `application/json` Error, `application/problem+json` Problem
- `422` Invalid input: `application/json` Error, `application/problem+json` Problem

## Schemas

### CreateWebhookInput

```json
{
  "type": "object",
  "properties": {
    "url": {
      "type": "string",
      "maxLength": 255,
      "format": "uri",
      "description": "An http or https address. The host may not be localhost, a name under .localhost or a literal loopback, private, link-local or unique-local IPv4 or IPv6 address (the IPv4 forms inside IPv6 addresses included). This is only the check when the address is saved: the app must also check every address a name resolves to before each delivery."
    },
    "events": {
      "minItems": 1,
      "type": "array",
      "items": {
        "type": "string",
        "enum": [
          "issue.created",
          "issue.updated",
          "issue.deleted",
          "comment.created"
        ]
      }
    },
    "project": {
      "type": [
        "string",
        "null"
      ]
    },
    "secret": {
      "anyOf": [
        {
          "type": "string",
          "minLength": 16,
          "maxLength": 80
        },
        {
          "type": "null"
        }
      ]
    }
  },
  "required": [
    "url",
    "events"
  ]
}
```

### CreatedWebhook

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "integer",
      "minimum": -9007199254740991,
      "maximum": 9007199254740991
    },
    "url": {
      "type": "string",
      "format": "uri"
    },
    "events": {
      "type": "array",
      "items": {
        "type": "string",
        "enum": [
          "issue.created",
          "issue.updated",
          "issue.deleted",
          "comment.created"
        ]
      }
    },
    "project": {
      "type": [
        "string",
        "null"
      ]
    },
    "active": {
      "type": "boolean"
    },
    "last_status": {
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
    },
    "last_delivered_at": {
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
    "secret": {
      "type": "string"
    }
  },
  "required": [
    "id",
    "url",
    "events",
    "project",
    "active",
    "last_status",
    "last_delivered_at",
    "secret"
  ]
}
```

### CreatedWebhookEnvelope

```json
{
  "type": "object",
  "properties": {
    "data": {
      "$ref": "#/components/schemas/CreatedWebhook"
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
