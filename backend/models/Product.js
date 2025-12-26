const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  soilType: {
    type: [String],
    enum: ['clay', 'sandy', 'loamy', 'silt', 'chalky', 'peaty'],
    default: []
  },
  climate: {
    type: [String],
    enum: ['tropical', 'temperate', 'arid', 'continental', 'polar'],
    default: []
  },
  waterConditions: {
    type: String,
    enum: ['low', 'moderate', 'high'],
    required: true
  },
  sunlight: {
    type: String,
    enum: ['full', 'partial', 'shade'],
    required: true
  },
  growingSeason: {
    type: String,
    required: true
  },
  stock: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Product', productSchema);

