const express = require("express");
const router = express.Router();
const Supplier = require("../models/Supplier");

// Create Supplier
router.post("/", async (req, res) => {
  const supplier = new Supplier(req.body);
  await supplier.save();
  res.json(supplier);
});

// Get All Suppliers ✅
router.get("/", async (req, res) => {
  const data = await Supplier.find();
  res.json(data);
});

// Bulk Insert ✅
router.post("/bulk", async (req, res) => {
  try {
    const suppliers = await Supplier.insertMany(req.body);
    res.json(suppliers);
  } catch (err) {
    res.status(500).json({ error: "Bulk insert failed" });
  }
});

module.exports = router;