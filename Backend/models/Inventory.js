const mongoose = require("mongoose");

const InventorySchema = new mongoose.Schema({
  supplier_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Supplier",
    required: true,
  },
  product_name: String,
  category: String,
  quantity: Number,
  price: Number,
});

module.exports = mongoose.model("Inventory", InventorySchema);