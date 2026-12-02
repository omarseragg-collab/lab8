# Lab 8 - Mini-Twitter REST API

Node.js and Express backend for the mini-twitter project. Data is stored in JavaScript arrays and objects, so it resets when the server restarts.

**Name:** Omar Mohamed Serag  
**ID:** 24P0429

## How to run

```
npm install
node server.js
```

The server runs on `http://localhost:5000`.

## API Documentation

Requests with a body must send the header `Content-Type: application/json`.

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | `/posts` | Read all posts | 200 |
| GET | `/posts/:id` | Read one post | 200 |
| POST | `/posts` | Upload a post | 201 |
| PUT | `/posts/:id` | Edit a post | 200 |
| DELETE | `/posts/:id` | Delete a post and its comments | 200 |
| GET | `/posts/:id/comments` | Read post comments | 200 |
| POST | `/posts/:id/comments` | Add a comment to a post | 201 |

### GET /posts

Response `200`:

```json
[
  { "id": 1, "name": "Hello", "content": "I am making a rest api" },
  { "id": 2, "name": "Hi", "content": "I am creating a web application" }
]
```

### GET /posts/:id

Example: `GET /posts/1`

Response `200`:

```json
{ "id": 1, "name": "Hello", "content": "I am making a rest api" }
```

Errors: `404` post not found.

### POST /posts

| Body field | Type | Required |
|---|---|---|
| name | string | yes |
| content | string | yes |

Request body:

```json
{ "name": "Node", "content": "My first post" }
```

Response `201`:

```json
{ "id": 3, "name": "Node", "content": "My first post" }
```

Errors: `400` name or content is missing.

### PUT /posts/:id

Takes the same body as `POST /posts`. Both fields are required.

Example: `PUT /posts/3`

```json
{ "name": "Node", "content": "My edited post" }
```

Response `200`:

```json
{ "id": 3, "name": "Node", "content": "My edited post" }
```

Errors: `400` name or content is missing, `404` post not found.

### DELETE /posts/:id

Example: `DELETE /posts/2`

Response `200`:

```json
{
  "message": "Deleted",
  "post": { "id": 2, "name": "Hi", "content": "I am creating a web application" }
}
```

Errors: `404` post not found.

### GET /posts/:id/comments

Example: `GET /posts/1/comments`

Response `200`:

```json
[
  { "comment": "This is a great start!" },
  { "comment": "Keep up the good work!" }
]
```

Errors: `404` post not found.

### POST /posts/:id/comments

| Body field | Type | Required |
|---|---|---|
| comment | string | yes |

Request body:

```json
{ "comment": "Nice post!" }
```

Response `201`:

```json
{ "comment": "Nice post!" }
```

Errors: `400` comment is missing, `404` post not found.

### Error format

```json
{ "error": "Post not found" }
```
