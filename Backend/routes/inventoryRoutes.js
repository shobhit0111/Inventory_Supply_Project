const express = require("express");
const router = express.Router();
const Inventory = require("../models/Inventory");
const Supplier = require("../models/Supplier");

// Create Inventory
router.post("/", async (req, res) => {
  const { supplier_id, quantity, price } = req.body;

  if (quantity < 0) return res.status(400).json({ error: "Invalid quantity" });
  if (price <= 0) return res.status(400).json({ error: "Invalid price" });

  const supplier = await Supplier.findById(supplier_id);
  if (!supplier) return res.status(400).json({ error: "Supplier not found" });

  const item = new Inventory(req.body);
  await item.save();

  res.json(item);
});

router.post("/bulk", async (req, res) => {
  try {
    const items = req.body;

    // Check if it's array
    if (!Array.isArray(items)) {
      return res.status(400).json({ error: "Expected an array of items" });
    }

    // Validate each item
    for (let item of items) {
      if (item.quantity < 0) {
        return res.status(400).json({ error: "Invalid quantity" });
      }
      if (item.price <= 0) {
        return res.status(400).json({ error: "Invalid price" });
      }

      const supplier = await Supplier.findById(item.supplier_id);
      if (!supplier) {
        return res.status(400).json({
          error: `Supplier not found for id ${item.supplier_id}`
        });
      }
    }

    // Insert all
    const savedItems = await Inventory.insertMany(items);

    res.json(savedItems);

  } catch (err) {
    res.status(500).json({ error: "Bulk insert failed" });
  }
});

router.get("/", async (req, res) => {
  const data = await Inventory.find().populate("supplier_id");
  res.json(data);
});


router.get("/grouped", async (req, res) => {
  try {
    const data = await Inventory.aggregate([
      {
        $group: {
          _id: "$supplier_id",

          totalValue: {
            $sum: { $multiply: ["$quantity", "$price"] }
          },

          items: { $push: "$$ROOT" }
        }
      },
      {
        $lookup: {
          from: "suppliers", //collection name in MongoDB
          localField: "_id",
          foreignField: "_id",
          as: "supplier"
        }
      },
      {
        $unwind: "$supplier"
      },
      {
        $sort: { totalValue: -1 } //highest value first
      }
    ]);

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Aggregation failed" });
  }
});
module.exports = router;