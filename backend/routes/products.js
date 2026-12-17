const router = require('express').Router();
const Product = require('../models/Product');

// GET /api/products : send all products, newest first
router.get('/', async (req, res) => {
  try {
    res.json(await Product.find().sort({ createdAt: -1 }));
  } catch (err) {
    res.status(500).json({ message: 'Could not load products' });
  }
});

// POST /api/products : save a new product
router.post('/', async (req, res) => {
  try {
    const { name, price, category } = req.body;
    const product = await Product.create({ name, price, category });
    res.status(201).json(product);
  } catch (err) {
    const status = err.name === 'ValidationError' ? 400 : 500;
    res.status(status).json({ message: err.message });
  }
});

module.exports = router;
