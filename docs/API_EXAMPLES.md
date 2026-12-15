# API examples

Swagger is available at `/api/docs`. The OpenAPI JSON is available at `/api/docs-json`.

## Check API liveness

```http
GET /health
```

The response is `200 OK` with `{"status":"ok"}`.

## Error envelope

An unknown route returns `404 Not Found` with this body:

```json
{
  "error": {
    "statusCode": 404,
    "code": "NOT_FOUND",
    "message": "Cannot GET /missing",
    "details": []
  }
}
```

Validation errors list individual messages in `details`. Server errors return a generic message.
