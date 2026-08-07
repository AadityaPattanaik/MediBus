import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

import "../styles/Doctors.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Doctors() {

  const location = useLocation();

  const aiSpeciality =
    new URLSearchParams(location.search).get("speciality");

  const doctors = [
    {
      id: 1,
      name: "Dr. Priya Singh",
      speciality: "General Physician",
      experience: "10 Years",
      rating: 4.9,
      fee: "₹500",
      hospital: "Apollo Hospital",
      languages: "English, Hindi",
      available: true,
      slot: "10:30 AM",
    },
    {
      id: 2,
      name: "Dr. Rajesh Sharma",
      speciality: "Cardiologist",
      experience: "15 Years",
      rating: 4.8,
      fee: "₹800",
      hospital: "AIIMS",
      languages: "English, Hindi",
      available: true,
      slot: "12:00 PM",
    },
    {
      id: 3,
      name: "Dr. Amit Kumar",
      speciality: "Orthopedic",
      experience: "12 Years",
      rating: 4.7,
      fee: "₹700",
      hospital: "CARE Hospital",
      languages: "English, Hindi",
      available: false,
      slot: "Tomorrow",
    },
    {
      id: 4,
      name: "Dr. Sneha Das",
      speciality: "Neurologist",
      experience: "11 Years",
      rating: 4.8,
      fee: "₹900",
      hospital: "KIMS",
      languages: "English, Odia",
      available: true,
      slot: "3:30 PM",
    },
    {
      id: 5,
      name: "Dr. Arjun Patel",
      speciality: "Dermatologist",
      experience: "8 Years",
      rating: 4.6,
      fee: "₹600",
      hospital: "SUM Hospital",
      languages: "English, Hindi",
      available: true,
      slot: "5:00 PM",
    },
    {
      id: 6,
      name: "Dr. Neha Verma",
      speciality: "ENT Specialist",
      experience: "9 Years",
      rating: 4.7,
      fee: "₹650",
      hospital: "Apollo Hospital",
      languages: "English, Hindi",
      available: true,
      slot: "2:15 PM",
    },
  ];

  const [search, setSearch] = useState("");
  const [speciality, setSpeciality] = useState(aiSpeciality || "All");

  const filteredDoctors = useMemo(() => {

    return doctors.filter((doctor) => {

      const matchesSearch =
        doctor.name.toLowerCase().includes(search.toLowerCase()) ||
        doctor.speciality.toLowerCase().includes(search.toLowerCase());

      const matchesSpeciality =
        speciality === "All" ||
        doctor.speciality === speciality;

      return matchesSearch && matchesSpeciality;

    });

  }, [search, speciality]);

  return (
    <>
      <Navbar />

      <section className="doctors-page">

        <div className="doctors-header">

          <h1>👨‍⚕ Find Doctors</h1>

          <p>
            Search experienced doctors and consult the right specialist.
          </p>

          {aiSpeciality && (
            <div
              style={{
                marginTop: "20px",
                display: "inline-block",
                background: "#e3f2fd",
                color: "#1565c0",
                padding: "10px 18px",
                borderRadius: "30px",
                fontWeight: "600",
              }}
            >
              🤖 AI Recommended Specialist: {aiSpeciality}
            </div>
          )}

        </div>

        <div className="doctor-search">

          <input
            type="text"
            placeholder="Search doctor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={speciality}
            onChange={(e) => setSpeciality(e.target.value)}
          >
            <option>All</option>
            <option>General Physician</option>
            <option>Cardiologist</option>
            <option>Orthopedic</option>
            <option>Neurologist</option>
            <option>Dermatologist</option>
            <option>ENT Specialist</option>
          </select>

        </div>

        <div className="doctor-list">

          {filteredDoctors.map((doctor) => (

            <div className="doctor-card" key={doctor.id}>

              <h2>👨‍⚕ {doctor.name}</h2>

              <p><strong>Speciality:</strong> {doctor.speciality}</p>

              <p><strong>Hospital:</strong> {doctor.hospital}</p>

              <p><strong>Experience:</strong> {doctor.experience}</p>

              <p><strong>Languages:</strong> {doctor.languages}</p>

              <p>⭐ {doctor.rating}</p>

              <p><strong>Fee:</strong> {doctor.fee}</p>

              <p>
                {doctor.available ? (
                  <span style={{ color: "green", fontWeight: "600" }}>
                    🟢 Available Today ({doctor.slot})
                  </span>
                ) : (
                  <span style={{ color: "red", fontWeight: "600" }}>
                    🔴 Next Available: {doctor.slot}
                  </span>
                )}
              </p>

              <button
                onClick={() =>
                  alert(
                    `Appointment request sent to ${doctor.name}.\n\nEstimated confirmation within 15 minutes.`
                  )
                }
              >
                📅 Book Appointment
              </button>

            </div>

          ))}

        </div>

      </section>

      <Footer />

    </>
  );
}

export default Doctors;