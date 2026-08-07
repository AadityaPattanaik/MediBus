import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getNearbyHospitals } from "../services/hospitalService";
import "../styles/Hospitals.css";

export default function Hospitals() {

  const location = useLocation();

  const speciality =
    new URLSearchParams(location.search).get("speciality");

  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        try {

          const res = await getNearbyHospitals(
            position.coords.latitude,
            position.coords.longitude
          );

          if (res.success) {
            setPlaces(res.data);
          } else {
            setPlaces([]);
          }

        } catch (err) {

          console.error(err);
          setPlaces([]);

        } finally {

          setLoading(false);

        }

      },

      () => {

        alert("Location permission denied.");

        setLoading(false);

      }

    );

  }, []);

  const filteredPlaces = useMemo(() => {

    let data = [...places];

    if (filter !== "all") {

      data = data.filter((place) => {

        const name = (place.name || "").toLowerCase();

        switch (filter) {

          case "hospital":
            return (
              name.includes("hospital") ||
              name.includes("medical") ||
              name.includes("apollo") ||
              name.includes("care") ||
              name.includes("aiims") ||
              name.includes("kims")
            );

          case "clinic":
            return name.includes("clinic");

          case "diagnostic":
            return (
              name.includes("diagnostic") ||
              name.includes("lab")
            );

          case "pharmacy":
            return (
              name.includes("pharmacy") ||
              name.includes("chemist") ||
              name.includes("medical store")
            );

          default:
            return true;

        }

      });

    }

    if (speciality) {

      data.sort((a, b) => {

        const aa = a.name.toLowerCase().includes(
          speciality.toLowerCase()
        );

        const bb = b.name.toLowerCase().includes(
          speciality.toLowerCase()
        );

        return bb - aa;

      });

    }

    return data;

  }, [places, filter, speciality]);

  return (
    <>

      <Navbar />

      <section className="hospital-page">

        <div className="hospital-header">

          <h1>Nearby Medical Facilities</h1>

          <p className="subtitle">

            Find nearby hospitals and medical facilities instantly.

          </p>

          {speciality && (

            <div
              style={{
                marginTop: "25px",
                background: "#eaf4ff",
                color: "#1565c0",
                display: "inline-block",
                padding: "12px 22px",
                borderRadius: "30px",
                fontWeight: "600"
              }}
            >

              🤖 AI Recommended Specialist:
              {" "}
              {speciality}

            </div>

          )}

        </div>

        <div className="filter-container">

          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={filter === "hospital" ? "active" : ""}
            onClick={() => setFilter("hospital")}
          >
            Hospitals
          </button>

          <button
            className={filter === "clinic" ? "active" : ""}
            onClick={() => setFilter("clinic")}
          >
            Clinics
          </button>

          <button
            className={filter === "diagnostic" ? "active" : ""}
            onClick={() => setFilter("diagnostic")}
          >
            Diagnostics
          </button>

          <button
            className={filter === "pharmacy" ? "active" : ""}
            onClick={() => setFilter("pharmacy")}
          >
            Pharmacy
          </button>

        </div>

        {loading ? (

          <h2 className="loading-text">

            Loading nearby medical facilities...

          </h2>

        ) : filteredPlaces.length === 0 ? (

          <h2 className="loading-text">

            No results found.

          </h2>

        ) : (

          <div className="hospital-grid">

            {filteredPlaces.map((place) => (

              <div
                className="hospital-card"
                key={place.placeId}
              >

                <h2>{place.name}</h2>

                <p>{place.address}</p>

                <p className="rating">

                  ⭐ {place.rating ?? "N/A"}

                </p>

                <a
                  href={place.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >

                  <button>

                    📍 View on Map

                  </button>

                </a>

              </div>

            ))}

          </div>

        )}

      </section>

      <Footer />

    </>
  );

}