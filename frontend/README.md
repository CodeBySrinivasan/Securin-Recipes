# Securin Recipes — Frontend (React + Vite + Tailwind via CDN)

## Quick start

```bash
cd frontend
npm install
# Optionally set API URL (defaults to http://localhost:4000)
# echo "VITE_API_URL=http://localhost:4000" > .env
npm run dev
# open http://localhost:5173
```

- Table columns: Title, Cuisine, Rating (stars), Total Time, Serves.
- Filters call `/api/recipes/search`.
- Clicking a row opens a right-side drawer with details & nutrients.
- Pagination available on the "All Recipes" (no filter) view.
