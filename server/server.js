const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

const hospitalRoutes = require("./routes/hospitalRoutes");
const medicineRoutes = require("./routes/medicineRoutes");
const aiRoutes = require("./routes/aiRoutes");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to MediBus Backend 🚑",
  });
});

app.use("/api/hospitals", hospitalRoutes);
app.use("/api/medicine", medicineRoutes);
app.use("/api/ai", aiRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 MediBus Server running on http://localhost:${PORT}`);
});