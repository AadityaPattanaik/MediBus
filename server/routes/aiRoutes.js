const express = require("express");
const router = express.Router();

const { getAIAnalysis } = require("../controllers/aiController");

router.post("/analyze", getAIAnalysis);

module.exports = router;