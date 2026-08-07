const { analyzeSymptoms } = require("../services/aiService");

const getAIAnalysis = async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms) {
      return res.status(400).json({
        message: "Symptoms are required.",
      });
    }

    const analysis = await analyzeSymptoms(symptoms);

    res.json(analysis);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Unable to analyze symptoms.",
    });
  }
};

module.exports = {
  getAIAnalysis,
};