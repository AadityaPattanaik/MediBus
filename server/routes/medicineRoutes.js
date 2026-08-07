const express = require("express");

const router = express.Router();

const {
  getNearbyPharmacies,
} = require("../controllers/medicineController");

router.get("/", getNearbyPharmacies);

module.exports = router;