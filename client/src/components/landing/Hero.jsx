import { Link } from "react-router-dom";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Trusted by 10,000+ households</span>
          <h1 className="text-balance">
            Skilled local workers, just a tap away.
          </h1>
          <p className="lead">
            Hire vetted plumbers, electricians, carpenters and more. Compare
            ratings, see live availability and book in minutes.
          </p>
          <div className="hero-cta">
            <Link to="/signup" className="btn btn-primary">
              Find a worker
            </Link>
            <Link to="/signup" className="btn btn-outline">
              Become a worker
            </Link>
          </div>

          <ul className="hero-stats">
            <li>
              <strong>4.8&#9733;</strong>
              <span className="muted">Avg. rating</span>
            </li>
            <li>
              <strong>2,400+</strong>
              <span className="muted">Verified workers</span>
            </li>
            <li>
              <strong>15 min</strong>
              <span className="muted">Avg. response</span>
            </li>
          </ul>
        </div>

        <aside className="hero-card" aria-label="Sample worker">
          <div className="hero-card-head">
            <div className="worker-avatar">RK</div>
            <div>
              <h3 style={{ margin: 0 }}>Rajesh Kumar</h3>
              <p className="muted" style={{ margin: 0 }}>
                Plumber &middot; Mumbai
              </p>
            </div>
            <span className="badge badge-success">
              <span className="dot dot-on"></span>Available
            </span>
          </div>

          <div className="hero-card-row">
            <span className="stars">
              <svg viewBox="0 0 24 24">
                <path d="m12 17.27 6.18 3.73-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
              4.7
            </span>
            <span className="muted">(24 reviews)</span>
            <span className="muted">&middot; &#8377;350/hr</span>
          </div>

          <div className="hero-card-tags">
            <span className="badge">Leak Repair</span>
            <span className="badge">Pipe Fitting</span>
            <span className="badge">Bathroom</span>
          </div>

          <button className="btn btn-primary btn-block" type="button">
            Request quote
          </button>
        </aside>
      </div>
    </section>
  );
}
