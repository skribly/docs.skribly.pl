# Activities for time entries

`GET /api/v1/time-activities`

Operation `activities`, group Time. Sign-in: bearerAuth.

## Answers

- `200` OK: `application/json` TimeActivityList
- `401` Missing or invalid token: `application/json` Error, `application/problem+json` Problem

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

### TimeActivityList

```json
{
  "type": "object",
  "properties": {
    "data": {
      "type": "array",
      "items": {
        "$ref": "#/components/schemas/TimeActivityOption"
      }
    }
  },
  "required": [
    "data"
  ]
}
```

### TimeActivityOption

```json
{
  "type": "object",
  "properties": {
    "id": {
      "type": "string",
      "enum": [
        "development",
        "review",
        "testing",
        "design",
        "meeting",
        "other"
      ]
    },
    "name": {
      "type": "string"
    },
    "current": {
      "type": "boolean"
    }
  },
  "required": [
    "id",
    "name",
    "current"
  ]
}
```
