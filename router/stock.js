const express = require('express');
const router = express.Router();

router.get("/stocks", (req, res) => {
  res.json({ message: "Get all stocks", stocks: [] });
});

router.post("/stocks", (req, res) => {
  res.json({ message: "Stock created", data: req.body });
});

module.exports = router;