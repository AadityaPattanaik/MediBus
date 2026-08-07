import axios from "axios";

const API = "http://localhost:5000/api";

export async function getNearbyHospitals(lat, lng) {
  try {
    const response = await axios.get(
      `${API}/hospitals?lat=${lat}&lng=${lng}`
    );

    return response.data;
  } catch (error) {
    console.error("Hospital API Error:", error);

    return {
      success: false,
      data: [],
    };
  }
}