# Securin Recipes — Backend (Node/Express + MongoDB)

## Quick start

1) Copy `.env.example` to `.env` and edit if needed.
2) Ensure MongoDB is running locally or via Docker:

   ```bash
   docker run -d --name mongo -p 27017:27017 mongo:6
   ```

3) Install deps and load data:

   ```bash
   cd backend
   npm install
   # Place your US_recipes.json under backend/data/ first
   npm run load
   npm run dev
   # API: http://localhost:4000
   ```

## Endpoints

- `GET /api/recipes?page=1&limit=10` — Paginated, sorted by `rating` desc.
- `GET /api/recipes/search?calories=<=400&title=pie&cuisine=American&total_time=<=120&rating=>=4.5`

## Example cURL

```bash
curl "http://localhost:4000/api/recipes?page=1&limit=5"
curl "http://localhost:4000/api/recipes/search?title=cake&rating=>=4"
```
