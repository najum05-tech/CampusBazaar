// src/components/WhyCampusBazaar.jsx
const DEFAULT_FEATURES = [
  { icon: "bi-mortarboard", title: "Student Only", description: "Verified accounts from your campus community." },
  { icon: "bi-tag", title: "Affordable", description: "Better prices than retail, no middlemen." },
  { icon: "bi-geo-alt", title: "Local", description: "Meet nearby, no shipping hassle." },
  { icon: "bi-lightning", title: "Easy", description: "List an item in under a minute." },
];

export default function WhyCampusBazaar({ benefits = [], loading, error }) {
  const items = benefits.length ? benefits : (!loading && !error ? DEFAULT_FEATURES : []);
  return (
    <section className="section why-section">
      <div className="container">
        <div className="section-head text-center mx-auto">
          <div className="section-label">Benefits</div>
          <h2 className="section-title">Why CampusBazaar</h2>
        </div>

        {loading && <p className="text-center text-muted">Loading benefits...</p>}
        {!loading && error && <p className="text-center text-danger">{error}</p>}

        <div className="row g-4">
          {items.map((f, i) => (
            <div className="col-6 col-md-3" key={f.id || f.title || i}>
              <div className="feature-card">
                <i className={`bi ${f.icon || "bi-star"}`}></i>
                <h6>{f.title}</h6>
                <p>{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
