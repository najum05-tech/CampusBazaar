// src/components/SellCTA.jsx
import { Link } from "react-router-dom";

const isLoggedIn = () => !!localStorage.getItem("token");

const DEFAULT_CTA = {
  heading: "Got something to sell?",
  description: "List your item in minutes and reach students on your campus.",
  buttonText: "Sell an Item",
  buttonLink: "/sell",
};

export default function SellCTA({ content, loading }) {
  const cta = { ...DEFAULT_CTA, ...(content || {}) };
  const to = cta.buttonLink || "/sell";

  return (
    <section className="section sell-cta">
      <div className="container">
        <div className="sell-cta-box text-center">
          <h2>{cta.heading}</h2>
          <p>{cta.description}</p>
          <Link to={to} className="btn-primary-custom">
            <i className="bi bi-plus-lg"></i> {cta.buttonText}
          </Link>
          {loading && <p className="text-muted mt-3 mb-0">Loading...</p>}
        </div>
      </div>
    </section>
  );
}
