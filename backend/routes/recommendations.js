const express = require('express');
const Product = require('../models/Product');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Get recommended products based on user preferences
router.get('/', auth, async (req, res) => {
  try {
    const user = req.user;
    const { soilType, climate, waterConditions } = req.query;

    const userSoilType = soilType || user.soilType;
    const userClimate = climate || user.climate;
    const userWaterConditions = waterConditions || user.waterConditions;

    if (!userSoilType || !userClimate || !userWaterConditions) {
      return res.status(400).json({ 
        message: 'Please provide soil type, climate, and water conditions' 
      });
    }

    // Find products that match user preferences
    const products = await Product.find({
      $or: [
        { soilType: { $in: [userSoilType] } },
        { climate: { $in: [userClimate] } },
        { waterConditions: userWaterConditions }
      ]
    }).limit(6);

    // Score and sort products by match
    const scoredProducts = products.map(product => {
      let score = 0;
      if (product.soilType.includes(userSoilType)) score += 3;
      if (product.climate.includes(userClimate)) score += 3;
      if (product.waterConditions === userWaterConditions) score += 2;
      return { ...product.toObject(), matchScore: score };
    });

    scoredProducts.sort((a, b) => b.matchScore - a.matchScore);

    res.json(scoredProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

