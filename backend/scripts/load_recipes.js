import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import 'dotenv/config';
import Recipe from '../src/models/Recipe.js';

const toNullNumber = (v) => {
  if (v === undefined || v === null) return null;
  if (typeof v === 'number') return Number.isNaN(v) ? null : v;
  const n = parseFloat(String(v).replace(/[^0-9.\-]/g, ''));
  return Number.isNaN(n) ? null : n;
};

const cleanNutrients = (nutr) => {
  const get = (k) => nutr && nutr[k] !== undefined ? nutr[k] : null;
  return {
    calories: toNullNumber(get('calories')),
    carbohydrateContent: toNullNumber(get('carbohydrateContent')),
    cholesterolContent: toNullNumber(get('cholesterolContent')),
    fiberContent: toNullNumber(get('fiberContent')),
    proteinContent: toNullNumber(get('proteinContent')),
    saturatedFatContent: toNullNumber(get('saturatedFatContent')),
    sodiumContent: toNullNumber(get('sodiumContent')),
    sugarContent: toNullNumber(get('sugarContent')),
    fatContent: toNullNumber(get('fatContent'))
  };
};

async function run() {
  const fileArg = process.argv[2];
  if (!fileArg) {
    console.error('Usage: node scripts/load_recipes.js <path-to-US_recipes.json>');
    process.exit(1);
  }

  const filepath = path.resolve(fileArg);
  if (!fs.existsSync(filepath)) {
    console.error('File not found:', filepath);
    process.exit(1);
  }

  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/recipes_db';
  await mongoose.connect(MONGODB_URI, { dbName: MONGODB_URI.split('/').pop() });

  const raw = JSON.parse(fs.readFileSync(filepath, 'utf-8'));
  const list = Array.isArray(raw) ? raw : Object.values(raw);

  const docs = list.map(r => ({
    cuisine: r.cuisine ?? null,
    title: r.title ?? '',
    rating: toNullNumber(r.rating),
    prep_time: toNullNumber(r.prep_time),
    cook_time: toNullNumber(r.cook_time),
    total_time: toNullNumber(r.total_time),
    description: r.description || '',
    nutrients: cleanNutrients(r.nutrients || {}),
    serves: r.serves || ''
  }));

  // optional: clear collection first
  await Recipe.deleteMany({});
  const { acknowledged, insertedCount } = await Recipe.collection.insertMany(docs, { ordered: false });
  console.log('Insert status:', acknowledged, 'count:', insertedCount);

  await mongoose.disconnect();
  console.log('Done.');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
