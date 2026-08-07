const axios = require("axios");
const env = require("../config/env");

/* -----------------------------
   Nearby Hospitals
------------------------------ */
async function fetchNearbyHospitals(latitude, longitude) {
  try {
    const response = await axios.post(
      "https://places.googleapis.com/v1/places:searchNearby",
      {
        includedTypes: ["hospital"],
        maxResultCount: 20,
        rankPreference: "POPULARITY",
        locationRestriction: {
          circle: {
            center: {
              latitude: Number(latitude),
              longitude: Number(longitude),
            },
            radius: 10000,
          },
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": env.GOOGLE_MAPS_API_KEY,
          "X-Goog-FieldMask":
            "places.id,places.displayName,places.formattedAddress,places.location,places.rating",
        },
      }
    );

    const places = response.data.places || [];

    return places.map((place) => ({
      placeId: place.id,
      name: place.displayName?.text || "Unknown Hospital",
      address: place.formattedAddress || "No address available",
      rating: place.rating ?? "N/A",
      latitude: place.location?.latitude,
      longitude: place.location?.longitude,

      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${place.displayName?.text}, ${place.formattedAddress}`
      )}`,
    }));
  } catch (err) {
    console.error(
      "Google Places API Error:",
      err.response?.data || err.message
    );

    return [];
  }
}

/* -----------------------------
   Nearby Pharmacies
------------------------------ */
async function fetchNearbyPharmacies(latitude, longitude) {
  try {
    const response = await axios.post(
      "https://places.googleapis.com/v1/places:searchNearby",
      {
        includedTypes: ["pharmacy"],
        maxResultCount: 20,
        rankPreference: "POPULARITY",
        locationRestriction: {
          circle: {
            center: {
              latitude: Number(latitude),
              longitude: Number(longitude),
            },
            radius: 10000,
          },
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": env.GOOGLE_MAPS_API_KEY,
          "X-Goog-FieldMask":
            "places.id,places.displayName,places.formattedAddress,places.location,places.rating",
        },
      }
    );

    const places = response.data.places || [];

    return places.map((place) => ({
      placeId: place.id,
      name: place.displayName?.text || "Unknown Pharmacy",
      address: place.formattedAddress || "No address available",
      rating: place.rating ?? "N/A",
      latitude: place.location?.latitude,
      longitude: place.location?.longitude,

      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${place.displayName?.text}, ${place.formattedAddress}`
      )}`,
    }));
  } catch (err) {
    console.error(
      "Google Places API Error:",
      err.response?.data || err.message
    );

    return [];
  }
}

module.exports = {
  fetchNearbyHospitals,
  fetchNearbyPharmacies,
};