import { Link } from "react-router-dom";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>
          Healthcare
          <br />
          <span>Made Smarter.</span>
        </h1>

        <p>
          AI-powered healthcare platform that helps you analyze symptoms,
          discover nearby hospitals, search medicines, consult doctors,
          and manage pharmacy inventory — all in one place.
        </p>

        <div className="hero-buttons">

          <Link to="/ai-assistant">
            <button className="primary-btn">
              🤖 Try AI Assistant
            </button>
          </Link>

          <Link to="/hospitals">
            <button className="secondary-btn">
              🏥 Find Hospitals
            </button>
          </Link>

        </div>

        <div className="hero-stats">

          <div className="stat-card">
            <h2>🤖</h2>
            <p>AI Symptom Analysis</p>
          </div>

          <div className="stat-card">
            <h2>🏥</h2>
            <p>Nearby Hospitals</p>
          </div>

          <div className="stat-card">
            <h2>💊</h2>
            <p>Medicine Search</p>
          </div>

          <div className="stat-card">
            <h2>👨‍⚕️</h2>
            <p>Doctor Consultation</p>
          </div>

        </div>

      </div>

      <div className="hero-image">

        <img
          src="https://cdn-icons-png.flaticon.com/512/2966/2966486.png"
          alt="Healthcare"
        />

      </div>

    </section>
  );
}

export default Hero;