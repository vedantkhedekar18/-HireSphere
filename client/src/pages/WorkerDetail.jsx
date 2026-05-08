import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { workersApi, jobsApi, reviewsApi } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import "./WorkerDetail.css";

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

export default function WorkerDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [worker, setWorker] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [job, setJob] = useState({
    description: "",
    address: "",
    scheduledFor: "",
  });
  const [review, setReview] = useState({ rating: 5, comment: "" });
  const [requestSubmitting, setRequestSubmitting] = useState(false);
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");
  const [requestError, setRequestError] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [dateError, setDateError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    workersApi
      .get(id)
      .then((data) => {
        if (!active) return;
        setWorker(data.worker);
        setReviews(data.reviews || []);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const validateScheduledDate = (dateString) => {
    if (!dateString) return null; // Optional field
    const selectedDate = new Date(dateString);
    const now = new Date();
    const threeMonthsLater = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
    
    if (selectedDate < now) {
      return "Date cannot be in the past";
    }
    if (selectedDate > threeMonthsLater) {
      return "Date cannot be more than 3 months in the future";
    }
    return null;
  };

  const submitRequest = async (e) => {
    e.preventDefault();
    setRequestError("");
    setRequestSuccess("");
    setDateError("");
    
    // Validate date if provided
    if (job.scheduledFor) {
      const dateErr = validateScheduledDate(job.scheduledFor);
      if (dateErr) {
        setDateError(dateErr);
        return;
      }
    }
    
    if (!user) {
      navigate("/login");
      return;
    }
    if (user.role !== "customer") {
      setRequestError("Only customers can request jobs.");
      return;
    }
    setRequestSubmitting(true);
    try {
      await jobsApi.create({
        workerId: worker._id,
        service: worker.service,
        description: job.description,
        address: job.address,
        scheduledFor: job.scheduledFor || undefined,
      });
      setRequestSuccess(
        "Request sent. You can track it in your dashboard."
      );
      setJob({ description: "", address: "", scheduledFor: "" });
    } catch (err) {
      setRequestError(err.message || "Failed to send request");
    } finally {
      setRequestSubmitting(false);
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    setReviewError("");
    setReviewSuccess("");
    if (!user) {
      navigate("/login");
      return;
    }
    if (user.role !== "customer") {
      setReviewError("Only customers can leave reviews.");
      return;
    }
    setReviewSubmitting(true);
    try {
      const data = await reviewsApi.create({
        workerId: worker._id,
        rating: review.rating,
        comment: review.comment,
      });
      setReviewSuccess("Thanks for your review!");
      setReview({ rating: 5, comment: "" });
      setWorker(data.worker);
      const fresh = await reviewsApi.forWorker(worker._id);
      setReviews(fresh.reviews || []);
    } catch (err) {
      setReviewError(err.message || "Failed to submit review");
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container section-sm">
        <p className="muted">Loading worker...</p>
      </div>
    );
  }
  if (error || !worker) {
    return (
      <div className="container section-sm">
        <div className="alert alert-error">{error || "Worker not found"}</div>
        <Link to="/" className="btn btn-outline" style={{ marginTop: 12 }}>
          Back to home
        </Link>
      </div>
    );
  }

  const initials = worker.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <section className="worker-detail section-sm">
      <div className="container">
        <Link to="/" className="back-link">&larr; Back</Link>

        <div className="worker-detail-grid">
          <div className="worker-detail-main">
            <div className="card worker-hero">
              <div className="worker-avatar worker-avatar-lg">{initials}</div>
              <div style={{ flex: 1 }}>
                <h1 style={{ margin: 0, fontSize: "1.6rem" }}>{worker.name}</h1>
                <p className="muted" style={{ margin: "4px 0" }}>
                  {worker.service} &middot; {worker.city}
                  {worker.area ? `, ${worker.area}` : ""}
                </p>
                <div className="row" style={{ gap: 12 }}>
                  <StarRating value={worker.rating || 0} />
                  <span className="muted">
                    ({worker.reviewsCount || 0} reviews)
                  </span>
                  <span className="muted">&middot;</span>
                  <strong>&#8377;{worker.hourlyRate || 0}/hr</strong>
                </div>
              </div>
              <span
                className={`badge ${
                  worker.available ? "badge-success" : "badge-muted"
                }`}
              >
                <span
                  className={`dot ${worker.available ? "dot-on" : "dot-off"}`}
                ></span>
                {worker.available ? "Available" : "Busy"}
              </span>
            </div>

            <div className="card">
              <h2 style={{ fontSize: "1.1rem", marginTop: 0 }}>About</h2>
              <p className="muted" style={{ marginBottom: 16 }}>
                {worker.bio || "No description provided yet."}
              </p>
              <div className="row" style={{ gap: 6 }}>
                {(worker.skills || []).map((s) => (
                  <span key={s} className="badge">
                    {s}
                  </span>
                ))}
              </div>
              <div className="divider"></div>
              <div className="info-grid">
                <div>
                  <span className="muted">Experience</span>
                  <strong>{worker.yearsExperience || 0} years</strong>
                </div>
                <div>
                  <span className="muted">Rate</span>
                  <strong>&#8377;{worker.hourlyRate || 0}/hr</strong>
                </div>
                <div>
                  <span className="muted">City</span>
                  <strong>{worker.city}</strong>
                </div>
                <div>
                  <span className="muted">Phone</span>
                  <strong>{worker.phone || "—"}</strong>
                </div>
              </div>
            </div>

            <div className="card">
              <h2 style={{ fontSize: "1.1rem", marginTop: 0 }}>
                Reviews ({reviews.length})
              </h2>
              {reviews.length === 0 ? (
                <p className="muted" style={{ margin: 0 }}>
                  No reviews yet. Be the first to leave one.
                </p>
              ) : (
                <ul className="reviews-list">
                  {reviews.map((r) => (
                    <li key={r._id} className="review-item">
                      <div className="row-between">
                        <strong>{r.customerName}</strong>
                        <StarRating value={r.rating} />
                      </div>
                      {r.comment && (
                        <p className="muted" style={{ margin: "6px 0 0" }}>
                          {r.comment}
                        </p>
                      )}
                      <span
                        className="muted"
                        style={{ fontSize: "0.8rem" }}
                      >
                        {new Date(r.createdAt).toLocaleDateString()}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {user?.role === "customer" && (
                <>
                  <div className="divider"></div>
                  <h3 style={{ marginTop: 0 }}>Leave a review</h3>
                  {reviewError && (
                    <div className="alert alert-error">{reviewError}</div>
                  )}
                  {reviewSuccess && (
                    <div className="alert alert-success">{reviewSuccess}</div>
                  )}
                  <form className="auth-form" onSubmit={submitReview}>
                    <div className="field">
                      <label htmlFor="rating">Rating</label>
                      <select
                        id="rating"
                        className="select"
                        value={review.rating}
                        onChange={(e) =>
                          setReview((r) => ({
                            ...r,
                            rating: Number(e.target.value),
                          }))
                        }
                      >
                        {[5, 4, 3, 2, 1].map((n) => (
                          <option key={n} value={n}>
                            {n} star{n > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="comment">Comment</label>
                      <textarea
                        id="comment"
                        className="textarea"
                        value={review.comment}
                        onChange={(e) =>
                          setReview((r) => ({ ...r, comment: e.target.value }))
                        }
                        placeholder="Share your experience..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={reviewSubmitting}
                    >
                      {reviewSubmitting ? "Submitting..." : "Submit review"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

          <aside className="worker-detail-side">
            <div className="card request-card">
              <h2 style={{ fontSize: "1.1rem", marginTop: 0 }}>
                Send Job Request
              </h2>
              {!user ? (
                <p className="muted">
                  Please <Link to="/login">log in</Link> as a customer to send a
                  request.
                </p>
              ) : user.role !== "customer" ? (
                <p className="muted">
                  Only customer accounts can request a worker.
                </p>
              ) : (
                <>
                  {requestError && (
                    <div className="alert alert-error">{requestError}</div>
                  )}
                  {requestSuccess && (
                    <div className="alert alert-success">{requestSuccess}</div>
                  )}
                  <form className="auth-form" onSubmit={submitRequest}>
                    <div className="field">
                      <label htmlFor="description">Service description</label>
                      <textarea
                        id="description"
                        className="textarea"
                        required
                        value={job.description}
                        onChange={(e) =>
                          setJob((j) => ({ ...j, description: e.target.value }))
                        }
                        placeholder="Describe the job..."
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="address">Address</label>
                      <input
                        id="address"
                        className="input"
                        required
                        value={job.address}
                        onChange={(e) =>
                          setJob((j) => ({ ...j, address: e.target.value }))
                        }
                        placeholder="Where is the job?"
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="scheduledFor">
                        Preferred date/time (optional)
                      </label>
                      <input
                        id="scheduledFor"
                        className="input"
                        type="datetime-local"
                        value={job.scheduledFor}
                        onChange={(e) => {
                          setJob((j) => ({
                            ...j,
                            scheduledFor: e.target.value,
                          }));
                          if (e.target.value) {
                            const err = validateScheduledDate(e.target.value);
                            setDateError(err || "");
                          } else {
                            setDateError("");
                          }
                        }}
                      />
                      {dateError && (
                        <span style={{ color: "#d32f2f", fontSize: "0.875rem", marginTop: "4px", display: "block" }}>
                          {dateError}
                        </span>
                      )}
                    </div>
                    <button
                      type="submit"
                      className="btn btn-primary btn-block"
                      disabled={requestSubmitting || !worker.available}
                    >
                      {requestSubmitting
                        ? "Sending..."
                        : worker.available
                        ? "Send request"
                        : "Worker is busy"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
