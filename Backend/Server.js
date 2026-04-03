const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
require("dotenv").config();
connectDB();

app.get("/", (req, res) => {
  res.send("API Working ✅");
});

app.use(cors());
app.use(express.json());
app.use("/supplier", require("./routes/supplierRoutes"));
app.use("/search", require("./routes/searchRoutes"));
app.use("/supplier", require("./routes/supplierRoutes"));
app.use("/inventory", require("./routes/inventoryRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));