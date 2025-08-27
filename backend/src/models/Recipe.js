import mongoose from 'mongoose';

const nutrientSchema = new mongoose.Schema({
  calories: { type: Number, default: null },
  carbohydrateContent: { type: Number, default: null },
  cholesterolContent: { type: Number, default: null },
  fiberContent: { type: Number, default: null },
  proteinContent: { type: Number, default: null },
  saturatedFatContent: { type: Number, default: null },
  sodiumContent: { type: Number, default: null },
  sugarContent: { type: Number, default: null },
  fatContent: { type: Number, default: null }
}, { _id: false });

const recipeSchema = new mongoose.Schema({
  cuisine: { type: String, index: true },
  title: { type: String, required: true, index: true },
  rating: { type: Number, default: null, index: true },
  prep_time: { type: Number, default: null },
  cook_time: { type: Number, default: null },
  total_time: { type: Number, default: null, index: true },
  description: { type: String, default: '' },
  nutrients: { type: nutrientSchema, default: {} },
  serves: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Recipe', recipeSchema);
