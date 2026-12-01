// src/components/Stats.jsx
import { useEffect, useState } from "react";
import { handleGetLandingStatsFunction } from "../api.js";

export default function Stats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError("");
        const res = await handleGetLandingStatsFunction();
        if (mounted) setStats(res.data || {});
      } catch (err) {
        if (mounted) setError(err.response?.data?.message || "Unable to load stats.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const items = [];
  if (stats && typeof stats.activeListings === "number") {
    items.push({ value: stats.activeListings.toLocaleString(), label: "Active Listings" });
  }
  if (stats && typeof stats.studentsJoined === "number") {
    items.push({ value: stats.studentsJoined.toLocaleString(), label: "Students Joined" });
  }
  // Successful Exchanges intentionally omitted unless backend provides reliable data.

  return (
    <section className="section stats-section">
      <div className="container">
        {loading && <p className="text-center text-muted mb-0">Loading stats...</p>}
        {!loading && error && <p className="text-center text-danger mb-0">{error}</p>}
        {!loading && !error && items.length > 0 && (
          <div className="row text-center g-4 justify-content-center">
            {items.map((s) => (
              <div className="col-md-4" key={s.label}>
                <h3>{s.value}</h3>
                <p>{s.label}</p>
              </div>
            ))}
          </div>
        )}
        {!loading && !error && items.length === 0 && (
          <p className="text-center text-muted mb-0">Stats unavailable.</p>
        )}
      </div>
    </section>
  );
}
