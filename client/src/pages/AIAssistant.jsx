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
          "Reach the nearest emergency hospital."
        ],
        medicines: [],
        doctorVisit: "Immediately",
        hospitalNeeded: true,
        speciality: "Emergency Medicine",
        disclaimer:
          "This is not a medical diagnosis. Seek immediate professional medical attention."
      });

      return;
    }

    try {
      setLoading(true);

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

          <button onClick={analyzeSymptoms}>
            Analyze Symptoms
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

              <span className={`severity-badge ${analysis.severity}`}>
                {analysis.severity.toUpperCase()}
              </span>

              <h3>Possible Condition</h3>
              <p>{analysis.condition}</p>

              {analysis.medicines &&
                analysis.medicines.length > 0 && (
                  <>
                    <h3>💊 Suggested OTC Medicines</h3>

                    <ul>
                      {analysis.medicines.map((medicine, index) => (
                        <li key={index}>{medicine}</li>
                      ))}
                    </ul>
                  </>
                )}

              <h3>Recommended Care</h3>

              <ul>
                {analysis.recommendedCare?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <ul>
                {analysis.recommendedCare?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <h3>💊 Suggested Medicines</h3>

              {analysis.medicines &&
                analysis.medicines.length > 0 ? (

                <ul>
                  {analysis.medicines.map((medicine, index) => (
                    <li key={index}>
                      {medicine}
                    </li>
                  ))}
                </ul>

              ) : (

                <p>
                  No over-the-counter medicine is recommended.
                  Please consult a doctor.
                </p>

              )}

              <h3>Doctor Visit</h3>

              <p>{analysis.doctorVisit}</p>

              <h3>Recommended Specialist</h3>

              <p>{analysis.speciality}</p>

              <hr />

              <strong>{analysis.disclaimer}</strong>

            </div>
            {(analysis.severity === "high" ||
              analysis.severity === "emergency") && (

                <div className="hospital-warning">

                  <h2>
                    🚨 Hospital Visit Recommended
                  </h2>

                  <p>
                    Based on your symptoms, the AI recommends immediate medical evaluation.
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

            <div className="human-approval">

              <h2>
                ⚠ Human Approval Required
              </h2>

              <p>

                The AI has completed its assessment.

                Please review the recommendation carefully before taking any medical action.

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

                    You have reviewed the AI recommendation.

                    You can now continue with your preferred healthcare option.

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