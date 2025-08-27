import express from 'express';
import Recipe from '../models/Recipe.js';
import { parseOpNumber } from '../utils/parseQuery.js';

const router = express.Router();

// GET /api/recipes?page&limit -> paginated, sorted by rating desc
router.get('/', async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      Recipe.find({}).sort({ rating: -1, _id: 1 }).skip(skip).limit(limit).lean(),
      Recipe.countDocuments({})
    ]);

    res.json({ page, limit, total, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/recipes/search?calories=<=400&title=pie&cuisine=American&total_time=<=120&rating=>=4.5
router.get('/search', async (req, res) => {
  try {
    const { calories, title, cuisine, total_time, rating } = req.query;
    const q = {};

    if (title) q.title = { $regex: title, $options: 'i' };
    if (cuisine) q.cuisine = new RegExp(`^${cuisine}$`, 'i');

    const timeQ = parseOpNumber(total_time);
    if (timeQ) q.total_time = timeQ;

    const ratingQ = parseOpNumber(rating);
    if (ratingQ) q.rating = ratingQ;

    const calQ = parseOpNumber(calories);
    if (calQ) q['nutrients.calories'] = calQ;

    const results = await Recipe.find(q).sort({ rating: -1, _id: 1 }).limit(200).lean();
    res.json({ count: results.length, data: results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
