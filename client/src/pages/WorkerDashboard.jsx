import { useEffect, useState } from "react";
import { jobsApi, workersApi } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import "./Dashboard.css";

const STATUS_LABELS = {
  requested: "Requested",
  accepted: "Accepted",
  in_progress: "In progress",
  completed: "Completed",
  cancelled: "Cancelled",
};
const STATUS_OPTIONS = [
  "requested",
  "accepted",
  "in_progress",
  "completed",
  "cancelled",
];

function statusBadgeClass(status) {
  if (status === "completed") return "badge badge-success";
  if (status === "cancelled") return "badge badge-muted";
  if (status === "in_progress" || status === "accepted")
    return "badge badge-warn";
  return "badge";
}

export default function WorkerDashboard() {
  const { user, workerProfile, setWorkerProfile, refresh } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [available, setAvailable] = useState(workerProfile?.available ?? true);
  const [hourlyRate, setHourlyRate] = useState(workerProfile?.hourlyRate ?? 0);
  const [savingStatus, setSavingStatus] = useState(false);
  const [savingRate, setSavingRate] = useState(false);
  const [rateError, setRateError] = useState("");
  const [rateSuccess, setRateSuccess] = useState("");

  useEffect(() => {
    setAvailable(workerProfile?.available ?? true);
    setHourlyRate(workerProfile?.hourlyRate ?? 0);
  }, [workerProfile]);

  useEffect(() => {
    jobsApi
      .list()
      .then((data) => setJobs(data.jobs || []))
      .catch(() => setJobs([]));
  }, []);

  const toggleAvailability = async (next) => {
    if (!workerProfile?._id) return;
    setSavingStatus(true);
    try {
      const data = await workersApi.setAvailability(workerProfile._id, next);
      setAvailable(data.worker.available);
      setWorkerProfile(data.worker);
      await refresh();
    } catch (_err) {
      // no-op
    } finally {
      setSavingStatus(false);
    }
  };

  const updateHourlyRate = async () => {
    if (!workerProfile?._id) return;
    setRateError("");
    setRateSuccess("");
    
    if (hourlyRate < 0) {
      setRateError("Hourly rate cannot be negative");
      return;
    }
    
    setSavingRate(true);
    try {
      const data = await workersApi.setHourlyRate(workerProfile._id, hourlyRate);
      setHourlyRate(data.worker.hourlyRate);
      setWorkerProfile(data.worker);
      setRateSuccess("Rate updated successfully!");
      setTimeout(() => setRateSuccess(""), 3000);
      await refresh();
    } catch (err) {
      setRateError(err.message || "Failed to update rate");
    } finally {
      setSavingRate(false);
    }
  };

  const updateJobStatus = async (jobId, status) => {
    try {
      const data = await jobsApi.update(jobId, { status });
      setJobs((list) =>
        list.map((j) => (j._id === jobId ? { ...j, status: data.job.status } : j))
      );
    } catch (_err) {
      // ignore
    }
  };

  const stats = {
    total: jobs.length,
    pending: jobs.filter((j) => j.status === "requested").length,
    inProgress: jobs.filter((j) => ["accepted", "in_progress"].includes(j.status))
      .length,
    completed: jobs.filter((j) => j.status === "completed").length,
  };

  return (
    <section className="dashboard section-sm">
      <div className="container">
        <header className="dashboard-head row-between">
          <div>
            <span className="eyebrow">Worker dashboard</span>
            <h1>Hi, {user?.name?.split(" ")[0] || "there"}</h1>
            <p className="lead">
              {workerProfile
                ? `${workerProfile.service} - ${workerProfile.city}`
                : "Manage your job requests and availability."}
            </p>
          </div>

          <div className="availability">
            <span className="muted" style={{ fontSize: "0.9rem" }}>
              Status
            </span>
            <button
              type="button"
              className={`switch ${available ? "on" : ""}`}
              onClick={() => toggleAvailability(!available)}
              disabled={savingStatus}
              aria-pressed={available}
              aria-label="Toggle availability"
            >
              <span className="switch-thumb"></span>
            </button>
            <span
              className={`badge ${
                available ? "badge-success" : "badge-muted"
              }`}
            >
              <span className={`dot ${available ? "dot-on" : "dot-off"}`}></span>
              {available ? "Available for jobs" : "Not available"}
            </span>
          </div>

          <div className="rate-adjustment" style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
            <span className="muted" style={{ fontSize: "0.9rem" }}>
              Hourly Rate
            </span>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: "0.9rem" }}>&#8377;</span>
              <input
                type="number"
                className="input"
                min="0"
                step="10"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                style={{ width: 100 }}
              />
              <span style={{ fontSize: "0.9rem" }}>/hr</span>
            </div>
            {rateError && (
              <span style={{ color: "#d32f2f", fontSize: "0.8rem" }}>
                {rateError}
              </span>
            )}
            {rateSuccess && (
              <span style={{ color: "#388e3c", fontSize: "0.8rem" }}>
                {rateSuccess}
              </span>
            )}
            <button
              type="button"
              className="btn btn-primary"
              onClick={updateHourlyRate}
              disabled={savingRate}
              style={{ fontSize: "0.85rem", padding: "6px 12px" }}
            >
              {savingRate ? "Saving..." : "Update Rate"}
            </button>
          </div>
        </header>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="muted">Total jobs</span>
            <strong>{stats.total}</strong>
          </div>
          <div className="stat-card">
            <span className="muted">Pending</span>
            <strong>{stats.pending}</strong>
          </div>
          <div className="stat-card">
            <span className="muted">In progress</span>
            <strong>{stats.inProgress}</strong>
          </div>
          <div className="stat-card">
            <span className="muted">Completed</span>
            <strong>{stats.completed}</strong>
          </div>
        </div>

        <h2 style={{ marginTop: 32, marginBottom: 12 }}>Job requests</h2>
        <div className="bookings-list">
          {jobs.length === 0 ? (
            <div className="card muted">
              No job requests yet. Customers will see you in the listings if you
              are available.
            </div>
          ) : (
            jobs.map((job) => (
              <div key={job._id} className="card booking-row">
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: 0 }}>
                    {job.service}
                    {job.customer?.name ? ` from ${job.customer.name}` : ""}
                  </h3>
                  <p className="muted" style={{ margin: "4px 0" }}>
                    {job.description}
                  </p>
                  <p className="muted" style={{ margin: 0, fontSize: "0.85rem" }}>
                    {new Date(job.createdAt).toLocaleString()} &middot;{" "}
                    {job.address}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: 8,
                  }}
                >
                  <span className={statusBadgeClass(job.status)}>
                    {STATUS_LABELS[job.status] || job.status}
                  </span>
                  <select
                    className="select"
                    value={job.status}
                    onChange={(e) => updateJobStatus(job._id, e.target.value)}
                    style={{ minWidth: 160 }}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {STATUS_LABELS[s]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
