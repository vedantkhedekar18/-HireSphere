import { Link } from "react-router-dom";
import "./WorkerCard.css";

function StarRating({ value }) {
  const rounded = Math.round(value * 10) / 10;
  return (
    <span className="stars" aria-label={`Rating ${rounded} out of 5`}>
      <svg viewBox="0 0 24 24">
        <path d="m12 17.27 6.18 3.73-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
      {rounded.toFixed(1)}
    </span>
  );
}

function Initials({ name }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return <div className="worker-avatar" aria-hidden="true">{initials}</div>;
}

export default function WorkerCard({ worker }) {
  return (
    <article className="worker-card">
      <div className="worker-card-top">
        <Initials name={worker.name} />
        <div className="worker-card-meta">
          <h3 className="worker-name">{worker.name}</h3>
          <p className="worker-service">{worker.service}</p>
        </div>
        <span
          className={`badge ${worker.available ? "badge-success" : "badge-muted"}`}
        >
          <span className={`dot ${worker.available ? "dot-on" : "dot-off"}`}></span>
          {worker.available ? "Available" : "Busy"}
        </span>
      </div>

      <p className="worker-bio">
        {worker.bio || "Experienced professional ready to help with your project."}
      </p>

      <div className="worker-tags">
        {(worker.skills || []).slice(0, 3).map((s) => (
          <span key={s} className="badge">
            {s}
          </span>
        ))}
      </div>

      <div className="worker-card-bottom">
        <div className="worker-info">
          <StarRating value={worker.rating || 0} />
          <span className="muted">({worker.reviewsCount || 0})</span>
          <span className="dot-sep">&middot;</span>
          <span className="muted">{worker.city}</span>
        </div>
        <div className="worker-price">
          <span className="muted">From</span>{" "}
          <strong>&#8377;{worker.hourlyRate || 0}/hr</strong>
        </div>
      </div>

      <Link to={`/workers/${worker._id}`} className="btn btn-primary btn-block">
        View profile
      </Link>
    </article>
  );
}
