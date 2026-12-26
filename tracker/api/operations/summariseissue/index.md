# A short summary of an issue suggested by the local model, never stored

> Sends the title, the description and the last comments of the issue, cut to a fixed length, to the model the server has switched on and answers its summary and at most three open questions, marked `generated_by: model`. The Tracker stores nothing of it. 404 when no model is switched on for the caller, 503 with the error code when the model does not answer or answers outside the schema.

`GET /api/v1/issues/{issue}/summary`

Operation `summariseIssue`, group Issues. Sign-in: bearerAuth.

## Parameters

| Name | In | Required | Type | Description |
| --- | --- | --- | --- | --- |
| `issue` | path | yes | string | Issue key such as WEB-12 (case-insensitive), or numeric id. |

## Answers

- `200` OK: `application/json` IssueSummaryEnvelope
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

### IssueSummary

```json
{
  "type": "object",
  "properties": {
    "summary": {
      "type": "string",
      "maxLength": 280
    },
    "open_questions": {
      "maxItems": 3,
      "type": "array",
      "items": {
        "type": "string",
        "maxLength": 280
      }
    },
    "model": {
      "type": "string"
    },
    "generated_by": {
      "type": "string",
      "const": "model"
    }
  },
  "required": [
    "summary",
    "open_questions",
    "model",
    "generated_by"
  ]
}
```

### IssueSummaryEnvelope

```json
{
  "type": "object",
  "properties": {
    "data": {
      "$ref": "#/components/schemas/IssueSummary"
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
