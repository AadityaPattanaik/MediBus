import axios from "axios";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const BASE_URL = "https://places.googleapis.com/v1/places:searchNearby";

export async function getNearbyHospitals(latitude, longitude) {
  try {
    const response = await axios.post(
      BASE_URL,
      {
        includedTypes: ["hospital"],
        maxResultCount: 10,
        locationRestriction: {
          circle: {
            center: {
              latitude,
              longitude,
            },
            radius: 5000,
          },
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": API_KEY,
          "X-Goog-FieldMask":
            "places.displayName,places.formattedAddress,places.location,places.rating",
        },
      }
    );

    return response.data.places || [];
  } catch (error) {
    console.error("Google Places Error:", error);

    return [];
  }
}