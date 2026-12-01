// src/components/HowItWorks.jsx
import "../styles/navbar.css";

const DEFAULT_STEPS = [
  { icon: "bi-search", title: "Find", description: "Search or browse listings from students near you." },
  { icon: "bi-chat-dots", title: "Connect", description: "Message the seller and agree on details." },
  { icon: "bi-arrow-left-right", title: "Exchange", description: "Meet on campus and complete the exchange." },
];

export default function HowItWorks({ steps = [], loading, error }) {
  const items = steps.length ? steps : (!loading && !error ? DEFAULT_STEPS : []);
  return (
    <section className="section how-it-works">
      <div className="container">
        <div className="section-head text-center mx-auto">
          <div className="section-label">Process</div>
          <h2 className="section-title">How It Works</h2>
        </div>

        {loading && <p className="text-center text-muted">Loading steps...</p>}
        {!loading && error && <p className="text-center text-danger">{error}</p>}

        <div className="row g-4">
          {items.map((s, i) => (
            <div className="col-md-4" key={s.id || s.title || i}>
              <div className="step-card">
                <div className="step-number">0{i + 1}</div>
                <i className={`bi ${s.icon || "bi-circle"}`}></i>
                <h5>{s.title}</h5>
                <p>{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
