import "../styles/hero.css";
import { Link } from "react-router-dom";

const DEFAULT_HERO = {
  categoryLabels: ["BUY", "SELL", "EXCHANGE", "CONNECT"],
  titleLine1: "Your Campus.",
  titleLine2: "Your Marketplace.",
  description:
    "A trusted platform where university students buy, sell, and exchange products safely within their campus community.",
  primaryButtonText: "Explore Marketplace",
  primaryButtonLink: "/browse",
  secondaryButtonText: "Sell an Item",
  secondaryButtonLink: "/sell",
  heroImage:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900&q=80",
};

function Hero({ content, loading }) {
  const hero = { ...DEFAULT_HERO, ...(content || {}) };
  const labels =
    Array.isArray(hero.categoryLabels) && hero.categoryLabels.length
      ? hero.categoryLabels
      : DEFAULT_HERO.categoryLabels;

  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center hero-row">
          <div className="col-lg-6 hero-content">
            <div className="hero-label">
              {labels.map((label, idx) => (
                <span key={`${label}-${idx}`}>
                  {idx > 0 && <b>•</b>}
                  <span>{label}</span>
                </span>
              ))}
            </div>

            <h1 className="hero-title">
              {hero.titleLine1}
              <br />
              <span>{hero.titleLine2}</span>
            </h1>

            <p className="hero-description">{hero.description}</p>

            <div className="hero-actions">
              <Link to={hero.primaryButtonLink || "/browse"} className="btn-primary-custom">
                {hero.primaryButtonText || "Explore Marketplace"}
                <i className="bi bi-arrow-right"></i>
              </Link>

              <Link to={hero.secondaryButtonLink || "/sell"} className="btn-secondary-custom">
                {hero.secondaryButtonText || "Sell an Item"}
              </Link>
            </div>
            {loading && <p className="text-muted mt-3 mb-0">Loading content...</p>}
          </div>

          <div className="col-lg-6 hero-image">
            <img src={hero.heroImage || DEFAULT_HERO.heroImage} alt="Campus marketplace hero" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
