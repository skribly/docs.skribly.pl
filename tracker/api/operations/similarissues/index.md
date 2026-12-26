# Open issues that may be the same as a new one, found by the local model, never acted on

> Embeds the title and the description of a draft, cut to a fixed length, with the embedding model the server has switched on and answers at most three open issues of the same project whose stored embeddings are close to it, nearest first, marked `generated_by: model`. A read: it stores nothing and changes nothing. 404 when no model is switched on for the caller, 503 with the error code when the model does not answer.

`POST /api/v1/issues/similar`

Operation `similarIssues`, group Issues. Sign-in: bearerAuth.

## Request body

- `application/json`, required: SimilarIssuesInput

## Answers

- `200` OK: `application/json` SimilarIssuesEnvelope
- `401` Missing or invalid token: `application/json` Error, `application/problem+json` Problem
- `403` The role or the token's abilities do not allow it: `application/json` Error, `application/problem+json` Problem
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

### SimilarIssues

```json
{
  "type": "object",
  "properties": {
    "issues": {
      "maxItems": 3,
      "type": "array",
      "items": {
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
          "title": {
            "type": "string"
          },
          "status": {
            "type": "string"
          },
          "similarity": {
            "type": "number",
            "minimum": 0,
            "maximum": 1
          }
        },
        "required": [
          "id",
          "key",
          "title",
          "status",
          "similarity"
        ]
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
    "issues",
    "model",
    "generated_by"
  ]
}
```

### SimilarIssuesEnvelope

```json
{
  "type": "object",
  "properties": {
    "data": {
      "$ref": "#/components/schemas/SimilarIssues"
    }
  },
  "required": [
    "data"
  ]
}
```

### SimilarIssuesInput

```json
{
  "type": "object",
  "properties": {
    "project": {
      "type": "string",
      "minLength": 1
    },
    "title": {
      "type": "string",
      "minLength": 1
    },
    "description": {
      "type": [
        "string",
        "null"
      ]
    }
  },
  "required": [
    "project",
    "title"
  ]
}
```
