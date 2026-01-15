# Cloudflare Workers + D1 CRUD Demo

This is a serverless CRUD API template using Cloudflare Workers, Hono, and D1 Database.

## Setup

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Login to Cloudflare**
    ```bash
    npx wrangler login
    ```

## Local Development

1.  **Create Local Database & Apply Schema**
    You can use `wrangler d1 execute` with the `--local` flag to setup your local database.
    ```bash
    npx wrangler d1 execute my-d1-db --local --file=./schema.sql
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```
    The server will start at `http://localhost:8787`.

## Deployment

1.  **Create D1 Database (Remote)**
    If you haven't created a database yet:
    ```bash
    npx wrangler d1 create my-d1-db
    ```
    *Copy the `database_id` from the output and update `wrangler.toml`.*

2.  **Apply Schema to Remote Database**
    ```bash
    npx wrangler d1 execute my-d1-db --remote --file=./schema.sql
    ```

3.  **Deploy Worker**
    ```bash
    npm run deploy
    ```

## API Endpoints

- `GET /users`: List all users
- `GET /users/:id`: Get a user by ID
- `POST /users`: Create a new user (Body: `{ "name": "John", "email": "john@example.com" }`)
- `PUT /users/:id`: Update a user
- `DELETE /users/:id`: Delete a user
