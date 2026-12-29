# Authentication API Contract

Base path: `/auth`

The registration, login, and authenticated-user endpoints described below are
implemented. Refresh tokens, logout/revocation, roles, and permissions remain
out of scope.

## Shared response conventions

Errors use the API's standard shape:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable explanation"
  }
}
```

Request validation failures return `422` and include a `details` array with
field locations and messages. Clients must not rely on exact validation-message
wording.

## `POST /auth/register` — implemented

Create a user account. The password is hashed using Argon2 before it is stored.
The response never contains the password or its hash.

### Request

Content type: `application/json`

```json
{
  "email": "learner@example.com",
  "password": "a password with at least 12 characters"
}
```

| Field | Type | Constraints |
| --- | --- | --- |
| `email` | string | Must be a valid email address; normalized to lowercase |
| `password` | string | 12–128 characters |

Unknown fields are rejected.

### Success — `201 Created`

```json
{
  "id": 42,
  "email": "learner@example.com"
}
```

### Errors

| Status | Error code | Meaning |
| --- | --- | --- |
| `409 Conflict` | `EMAIL_ALREADY_REGISTERED` | An account with this email already exists |
| `422 Unprocessable Content` | `VALIDATION_ERROR` | Email or password failed validation |

## `POST /auth/login` — implemented

Accept JSON credentials and return a short-lived access token.

### Request

```json
{
  "email": "learner@example.com",
  "password": "the account password"
}
```

### Success — `200 OK`

```json
{
  "access_token": "<signed-token>",
  "token_type": "bearer",
  "expires_in": 900
}
```

### Errors

| Status | Error code | Meaning |
| --- | --- | --- |
| `401 Unauthorized` | `INVALID_CREDENTIALS` | Email/password is invalid |
| `422 Unprocessable Content` | `VALIDATION_ERROR` | Request body failed validation |

Unknown email and wrong password produce the same response so the API does not
reveal whether an account exists. Access tokens expire after 15 minutes. A
random signing secret of at least 32 bytes must be configured as
`JWT_SECRET_KEY`; it must not be committed.

### Using an access token

Send the token in the standard HTTP authorization header when calling a
protected endpoint:

```http
Authorization: Bearer <signed-token>
```

Missing, invalid, or expired tokens return `401 Unauthorized` with the
`INVALID_CREDENTIALS` error code and a `WWW-Authenticate: Bearer` header.

## `GET /auth/me` — implemented

Return the account associated with a valid bearer token.

Success — `200 OK`:

```json
{
  "id": 42,
  "email": "learner@example.com"
}
```

Missing, invalid, or expired tokens return `401 Unauthorized`.

### Scope boundary

This contract does not define refresh tokens, logout/revocation, roles, or
permissions yet. A valid identity without a required permission will receive
`403 Forbidden` when authorization rules are introduced.
