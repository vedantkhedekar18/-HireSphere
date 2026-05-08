import { useEffect, useState } from "react";
import Hero from "../components/landing/Hero.jsx";
import Services from "../components/landing/Services.jsx";
import HowItWorks from "../components/landing/HowItWorks.jsx";
import CTA from "../components/landing/CTA.jsx";
import WorkerCard from "../components/WorkerCard.jsx";
import { workersApi } from "../api.js";
import "./Home.css";

export default function Home() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    workersApi
      .list()
      .then((data) => {
        if (!active) return;
        setWorkers((data.workers || []).slice(0, 6));
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || "Failed to load workers");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <Hero />

      <section className="featured section">
        <div className="container">
          <div className="row-between" style={{ marginBottom: 24 }}>
            <div>
              <span className="eyebrow">Top rated</span>
              <h2 style={{ marginTop: 12 }}>Featured workers near you</h2>
            </div>
            <a href="/signup" className="btn btn-outline btn-sm">
              View all
            </a>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {loading ? (
            <div className="featured-grid">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="worker-card-skeleton" />
              ))}
            </div>
          ) : workers.length === 0 ? (
            <div className="card text-center muted">
              No workers yet. Run <code>npm run seed</code> to populate demo
              data.
            </div>
          ) : (
            <div className="featured-grid">
              {workers.map((w) => (
                <WorkerCard key={w._id} worker={w} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Services />
      <HowItWorks />
      <CTA />
    </>
  );
}
