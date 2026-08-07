const { success, error } = require("../utils/response");

const {
  fetchNearbyHospitals,
} = require("../services/googleMapsService");

async function getNearbyHospitals(req, res) {
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return error(res, "Latitude and Longitude are required.", 400);
    }

    const hospitals = await fetchNearbyHospitals(lat, lng);

    return success(
      res,
      hospitals,
      "Nearby hospitals fetched successfully."
    );
  } catch (err) {
    console.error(err);

    return error(res, "Unable to fetch hospitals.");
  }
}

module.exports = {
  getNearbyHospitals,
};