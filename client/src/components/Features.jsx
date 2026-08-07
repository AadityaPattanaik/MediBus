import "../styles/Features.css";

function Features() {
  const features = [
    {
      icon: "🤖",
      title: "AI Symptom Checker",
      desc: "Analyze symptoms using AI and receive healthcare guidance with severity detection.",
    },
    {
      icon: "🏥",
      title: "Nearby Hospitals",
      desc: "Locate hospitals, emergency wards, clinics and pharmacies near your location.",
    },
    {
      icon: "👨‍⚕️",
      title: "Doctor Consultation",
      desc: "Find specialists, view details and book consultation appointments.",
    },
    {
      icon: "💊",
      title: "Medicine Finder",
      desc: "Search medicines and check nearby pharmacy availability with Maps.",
    },
    {
      icon: "📦",
      title: "Vendor Inventory",
      desc: "Manage medicine inventory, prices and low-stock alerts.",
    },
    {
      icon: "🛡️",
      title: "Human Approval",
      desc: "Medical decisions always remain with the user and healthcare professionals.",
    },
  ];

  return (
    <>
      <section className="features-section" id="services">
        <h2>Our Features</h2>
        <p>
          MediBus combines AI with healthcare services to provide a safer,
          faster and smarter medical experience.
        </p>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <h1>{feature.icon}</h1>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="workflow-section">
        <h2>How MediBus Works</h2>

        <div className="workflow">
          <div>📝 Enter Symptoms</div>
          <span>→</span>

          <div>🤖 AI Analysis</div>
          <span>→</span>

          <div>⚠ Severity Detection</div>
          <span>→</span>

          <div>👨‍⚕ Human Approval</div>
          <span>→</span>

          <div>🏥 Doctor / Hospital</div>
        </div>
      </section>
    </>
  );
}

export default Features;