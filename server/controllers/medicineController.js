const { success, error } = require("../utils/response");
const {
  fetchNearbyPharmacies,
} = require("../services/googleMapsService");

async function getNearbyPharmacies(req, res) {
  try {
    const { lat, lng, medicine } = req.query;

    if (!lat || !lng) {
      return error(res, "Latitude and Longitude are required.", 400);
    }

    const pharmacies = await fetchNearbyPharmacies(lat, lng);

    const availabilityOptions = [
      "🟢 In Stock",
      "🟡 Limited Stock",
      "🔴 Out of Stock",
    ];

    const result = pharmacies.map((pharmacy, index) => ({
      ...pharmacy,

      searchedMedicine: medicine || "",

      availability:
        availabilityOptions[index % availabilityOptions.length],

      estimatedPrice:
        medicine && medicine.length > 0
          ? `₹${Math.floor(Math.random() * 300 + 20)}`
          : "N/A",

      delivery:
        Math.random() > 0.5 ? "Home Delivery Available" : "Pickup Only",
    }));

    return success(
      res,
      result,
      "Nearby pharmacies fetched successfully."
    );

  } catch (err) {

    console.error(err);

    return error(
      res,
      "Unable to fetch nearby pharmacies."
    );

  }
}

module.exports = {
  getNearbyPharmacies,
};