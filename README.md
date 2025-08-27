# Securin Assignment — Recipe Data Collection & API + Frontend

This is a complete reference implementation for the assignment.

## What this project is about (plain-English)

You are given a large JSON file (`US_recipes.json`) with recipe records. Your job is to:
1. **Parse** that JSON (convert any `NaN` values to `null`) and **load** it into a database.
2. Build a **REST API** that exposes this recipe data with:
   - An **all recipes** endpoint (paginated, sorted by rating desc)
   - A **search** endpoint that supports filters like calories, title, cuisine, total time, rating.
3. Create a **React frontend** to view recipes in a table, filter them, and open a detail drawer.

We use **Node.js + Express** for the backend and **MongoDB** for the database, and **React (Vite)** for the frontend.

---

## Folder structure

```text
securin-recipes/
├─ backend/          # Node.js API + data loader
│  ├─ src/
│  │  ├─ models/Recipe.js
│  │  ├─ routes/recipes.js
│  │  └─ utils/parseQuery.js
│  ├─ scripts/load_recipes.js
│  ├─ data/US_recipes.json        # <-- place your dataset here
│  ├─ .env.example
│  └─ package.json
└─ frontend/         # React UI (Vite) + Tailwind via CDN
   ├─ src/
   │  ├─ components/{Drawer.jsx,RatingStars.jsx}
   │  ├─ App.jsx
   │  └─ main.jsx
   ├─ index.html
   └─ package.json
```

---

## Step-by-step: Run locally

### 0) Prerequisites
- Node.js 18+
- MongoDB running locally **or** via Docker

Start Mongo with Docker (quickest):
```bash
docker run -d --name mongo -p 27017:27017 mongo:6
```

### 1) Load data into MongoDB
1. Put your `US_recipes.json` file at `backend/data/US_recipes.json`.
2. Configure backend env:
   ```bash
   cd backend
   cp .env.example .env  # edit if needed
   npm install
   npm run load          # parses & inserts recipes (NaN -> null)
   ```

### 2) Start the API
```bash
npm run dev
# API is at http://localhost:4000
```

Test with curl:
```bash
curl "http://localhost:4000/api/recipes?page=1&limit=10"
curl "http://localhost:4000/api/recipes/search?calories=<=400&title=pie&rating=>=4.5"
```

### 3) Start the frontend
```bash
cd ../frontend
npm install
# Optional: echo "VITE_API_URL=http://localhost:4000" > .env
npm run dev
# Open http://localhost:5173
```

---

## API Contract (examples)

- `GET /api/recipes?page=1&limit=10`
```json
{
  "page": 1,
  "limit": 10,
  "total": 8450,
  "data": [ { "_id":"...", "title":"...", "rating":4.6, ... } ]
}
```

- `GET /api/recipes/search?calories=<=400&title=pie&rating=>=4.5`
```json
{
  "count": 12,
  "data": [ { "_id":"...", "title":"...", "nutrients":{"calories": 320}, ... } ]
}
```

---

## Notes / Assumptions

- Loader accepts both an **array** or an **object keyed by ids** — it will handle either case.
- Numeric parsing strips units (e.g., `"400 kcal"` -> `400`); anything not a number becomes `null`.
- Search supports operators `>=, <=, >, <, =` for `rating`, `total_time`, and `nutrients.calories`.
- Title search uses **contains** (case-insensitive). Cuisine is **exact** (case-insensitive).

---

## Optional: Docker for Mongo only

If you prefer containerized Mongo only (API + UI run on host):
```bash
docker run -d --name mongo -p 27017:27017 mongo:6
```

---

## What to submit (if this were the assignment)

- Your Git repo containing:
  - All source code (backend + frontend + loader)
  - README with setup instructions
  - Sample `.env.example`
  - Screenshots or short video of the UI & API calls (optional)
- Ensure your commit history is clean and meaningful.
