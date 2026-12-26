# What changed between two versions of a page

`GET /api/v1/projects/{project}/wiki/{page}/compare`

Operation `compareWikiVersions`, group Wiki. Sign-in: bearerAuth.

## Parameters

| Name | In | Required | Type | Description |
| --- | --- | --- | --- | --- |
| `project` | path | yes | string | Project key such as WEB, or numeric id. |
| `page` | path | yes | string | Address of a wiki page, such as how-we-work. |
| `from` | query | yes | object |  |
| `to` | query | yes | object |  |

## Answers

- `200` OK: `application/json` WikiComparisonEnvelope
- `401` Missing or invalid token: `application/json` Error, `application/problem+json` Problem
- `404` No such issue, project or attachment: `application/json` Error, `application/problem+json` Problem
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

### WikiComparison

```json
{
  "type": "object",
  "properties": {
    "from": {
      "$ref": "#/components/schemas/WikiVersion"
    },
    "to": {
      "$ref": "#/components/schemas/WikiVersion"
    },
    "lines": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "kind": {
            "type": "string",
            "enum": [
              "same",
              "removed",
              "added",
              "gap"
            ]
          },
          "text": {
            "type": "string"
          }
        },
        "required": [
          "kind",
          "text"
        ]
      }
    },
    "cut": {
      "type": "boolean"
    }
  },
  "required": [
    "from",
    "to",
    "lines",
    "cut"
  ]
}
```

### WikiComparisonEnvelope

```json
{
  "type": "object",
  "properties": {
    "data": {
      "$ref": "#/components/schemas/WikiComparison"
    }
  },
  "required": [
    "data"
  ]
}
```

### WikiVersion

```json
{
  "type": "object",
  "properties": {
    "version": {
      "type": "integer",
      "minimum": 1,
      "maximum": 9007199254740991
    },
    "title": {
      "type": "string"
    },
    "comment": {
      "type": [
        "string",
        "null"
      ]
    },
    "author": {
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
    "created_at": {
      "type": "string",
      "format": "date-time",
      "pattern": "^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$"
    },
    "body": {
      "type": "string"
    }
  },
  "required": [
    "version",
    "title",
    "comment",
    "author",
    "created_at"
  ]
}
```
