import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories.jsx";
import FeaturedProducts from "../components/FeaturedProducts.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import WhyCampusBazaar from "../components/WhyCampusBazaar.jsx";
import Stats from "../components/Stats.jsx";
import SellCTA from "../components/SellCTA.jsx";
import Footer from "../components/Footer.jsx";
import { handleGetLandingContentFunction } from "../api.js";

function Home() {
  const [landing, setLanding] = useState({
    hero: null,
    categories: [],
    howItWorks: [],
    benefits: [],
    cta: null,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError("");
        const res = await handleGetLandingContentFunction();
        if (mounted && res.data) {
          setLanding({
            hero: res.data.hero ?? null,
            categories: Array.isArray(res.data.categories) ? res.data.categories : [],
            howItWorks: Array.isArray(res.data.howItWorks) ? res.data.howItWorks : [],
            benefits: Array.isArray(res.data.benefits) ? res.data.benefits : [],
            cta: res.data.cta ?? null,
          });
        }
      } catch (err) {
        if (mounted) setError(err.response?.data?.message || "Unable to load landing content.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <>
      <Navbar />

      <main>
        <Hero content={landing.hero} loading={loading} />
        <Categories categories={landing.categories} loading={loading} error={error} />
        <FeaturedProducts />
        <HowItWorks steps={landing.howItWorks} loading={loading} error={error} />
        <WhyCampusBazaar benefits={landing.benefits} loading={loading} error={error} />
        <Stats />
        <SellCTA content={landing.cta} loading={loading} />
        <Footer />
      </main>
    </>
  );
}

export default Home;
