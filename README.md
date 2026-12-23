# Forum Posts API

This Node.js course project handles forum posts, comments and likes. It supports searches by author, tags and date range.

Follow a request from the [Express routes](src/routes/post.routes.js) to the [service](src/services/post.service.js) and [Mongoose queries](src/repositories/post.repository.js). Joi checks post and comment input. The account routes are placeholders, so this exercise is intended for local use.

## Try it locally

Use Node.js 22.20, npm and a local MongoDB instance. Use fictional data in a dedicated practice database.

```sh
npm install
MONGO_URI=mongodb://127.0.0.1:27017 DB_NAME=forum_practice PORT=3000 npm start
```

In a second terminal, try a read-only request.

```sh
curl http://localhost:3000/forum/posts/author/demo
```

An empty collection returns `[]`.
