import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "../styles/AIAssistant.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function AIAssistant() {
  const navigate = useNavigate();

  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [approved, setApproved] = useState(false);

  const emergencyKeywords = [
    "chest pain",
    "difficulty breathing",
    "can't breathe",
    "cannot breathe",
    "heart attack",
    "stroke",
    "seizure",
    "unconscious",
    "heavy bleeding",
    "blood vomiting",
    "severe burn",
    "poison",
    "suicide",
    "overdose",
  ];

  const analyzeSymptoms = async () => {
    if (!symptoms.trim()) {
      alert("Please describe your symptoms.");
      return;
    }

    setApproved(false);

    const lower = symptoms.toLowerCase();

    const emergencyDetected = emergencyKeywords.some((word) =>
      lower.includes(word)
    );

    if (emergencyDetected) {
      setAnalysis({
        condition: "Possible Medical Emergency",
        severity: "emergency",
        recommendedCare: [
          "Call emergency medical services immediately.",
          "Do not delay treatment.",
          "Reach the nearest emergency hospital.",
        ],
        medicines: [],
        doctorVisit: "Immediately",
        hospitalNeeded: true,
        speciality: "Emergency Medicine",
        disclaimer:
          "This is not a medical diagnosis. Seek immediate professional medical attention.",
      });

      return;
    }

    try {
      setLoading(true);
      setAnalysis(null);

      const res = await axios.post(
        "http://localhost:5000/api/ai/analyze",
        {
          symptoms,
        }
      );

      setAnalysis(res.data);
    } catch (err) {
      console.error(err);
      alert("Unable to analyze symptoms.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="ai-page">
        <div className="ai-header">
          <h1>🤖 AI Medical Assistant</h1>

          <p>
            Describe your symptoms and receive AI-powered healthcare guidance.
          </p>
        </div>

        <div className="ai-input-box">
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="Example: Fever, headache, sore throat for 2 days..."
          />

          <button onClick={analyzeSymptoms} disabled={loading}>
            {loading ? "Analyzing..." : "Analyze Symptoms"}
          </button>
        </div>

        {loading && (
          <h2
            style={{
              textAlign: "center",
              marginBottom: "50px",
            }}
          >
            🤖 AI is analysing your symptoms...
          </h2>
        )}

        {!loading && analysis && (
          <div className="ai-result">
            <h2>AI Analysis Report</h2>

            <div className="result-card">
              {/* Severity */}
              <span className={`severity-badge ${analysis.severity}`}>
                {analysis.severity?.toUpperCase()}
              </span>

              {/* Possible Condition */}
              <h3>Possible Condition</h3>

              <p>
                {analysis.condition || "Unable to determine a possible condition."}
              </p>

              {/* Recommended Care */}
              <h3>Recommended Care</h3>

              {Array.isArray(analysis.recommendedCare) &&
                analysis.recommendedCare.length > 0 ? (
                <ul>
                  {[
                    ...new Set(
                      analysis.recommendedCare
                        .filter((item) => item && item.trim())
                        .map((item) => item.trim())
                    ),
                  ].map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>No specific care instructions were provided.</p>
              )}

              {/* Suggested OTC Medicines */}

              <h3>💊 Suggested OTC Medicines</h3>

              {Array.isArray(analysis.medicines) &&
                analysis.medicines.length > 0 ? (

                <ul>
                  {[...new Set(
                    analysis.medicines
                      .filter((medicine) => medicine && medicine.trim())
                      .map((medicine) => medicine.trim())
                  )].map((medicine, index) => (
                    <li key={index}>{medicine}</li>
                  ))}
                </ul>

              ) : (

                <p>
                  No specific OTC medicine is recommended for these symptoms.
                </p>

              )}


              {/* Topical Treatment */}

              <h3>🧴 Topical / Local Treatment</h3>

              {Array.isArray(analysis.topicalTreatments) &&
                analysis.topicalTreatments.length > 0 ? (

                <ul>
                  {[...new Set(
                    analysis.topicalTreatments
                      .filter((treatment) => treatment && treatment.trim())
                      .map((treatment) => treatment.trim())
                  )].map((treatment, index) => (
                    <li key={index}>{treatment}</li>
                  ))}
                </ul>

              ) : (

                <p>
                  No specific topical treatment is recommended for these symptoms.
                </p>

              )}
              {/* Doctor Visit */}
              <h3>Doctor Visit</h3>

              <p>
                {analysis.doctorVisit || "Please consult a healthcare professional."}
              </p>

              {/* Specialist */}
              <h3>Recommended Specialist</h3>

              <p>
                {analysis.speciality || "General Practitioner"}
              </p>

              {/* Disclaimer */}
              <hr />

              <strong>
                {analysis.disclaimer ||
                  "This is not a medical diagnosis. Please consult a licensed healthcare professional."}
              </strong>
            </div>

            {/* Hospital Warning */}
            {(analysis.severity === "high" ||
              analysis.severity === "emergency" ||
              analysis.hospitalNeeded === true) && (
                <div className="hospital-warning">
                  <h2>🚨 Hospital Visit Recommended</h2>

                  <p>
                    Based on the assessment, medical evaluation is recommended.
                  </p>

                  <button
                    onClick={() =>
                      navigate(
                        `/hospitals?speciality=${encodeURIComponent(
                          analysis.speciality || ""
                        )}`
                      )
                    }
                  >
                    🏥 Find Nearby Hospitals
                  </button>
                </div>
              )}

            {/* Human Approval */}
            <div className="human-approval">
              <h2>⚠ Human Approval Required</h2>

              <p>
                The AI has completed its assessment. Please review the
                recommendation carefully before taking any medical action.
                This ensures that a human makes the final healthcare decision.
              </p>

              {!approved ? (
                <div className="approval-buttons">
                  <button
                    className="approve-btn"
                    onClick={() => setApproved(true)}
                  >
                    ✔ I Understand
                  </button>

                  <button
                    className="doctor-btn"
                    onClick={() =>
                      navigate(
                        `/doctors?speciality=${encodeURIComponent(
                          analysis.speciality || ""
                        )}`
                      )
                    }
                  >
                    👨‍⚕ Consult Doctor
                  </button>

                  <button
                    className="hospital-btn"
                    onClick={() =>
                      navigate(
                        `/hospitals?speciality=${encodeURIComponent(
                          analysis.speciality || ""
                        )}`
                      )
                    }
                  >
                    🏥 Nearby Hospitals
                  </button>
                </div>
              ) : (
                <div
                  style={{
                    marginTop: "20px",
                    padding: "18px",
                    background: "#ecfdf5",
                    border: "1px solid #22c55e",
                    borderRadius: "10px",
                  }}
                >
                  <h3
                    style={{
                      color: "#16a34a",
                    }}
                  >
                    ✅ Recommendation Approved
                  </h3>

                  <p>
                    You have reviewed the AI recommendation. You can now
                    continue with your preferred healthcare option.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default AIAssistant;