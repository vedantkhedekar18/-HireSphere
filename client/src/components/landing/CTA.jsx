import { Link } from "react-router-dom";
import "./CTA.css";

export default function CTA() {
  return (
    <section className="cta section">
      <div className="container">
        <div className="cta-card">
          <div>
            <h2 className="text-balance">
              Earn money with your skills. Join HireSphere as a worker.
            </h2>
            <p className="lead">
              Get matched with customers near you. Set your own rates. Build
              your reputation with verified reviews.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/signup" className="btn btn-primary">
              Become a worker
            </Link>
            <Link to="/signup" className="btn btn-outline">
              Hire a worker
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
