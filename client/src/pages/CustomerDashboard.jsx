import { useEffect, useMemo, useState } from "react";
import WorkerCard from "../components/WorkerCard.jsx";
import FilterBar from "../components/FilterBar.jsx";
import { workersApi, jobsApi } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import "./Dashboard.css";

const STATUS_LABELS = {
  requested: "Requested",
  accepted: "Accepted",
  in_progress: "In progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

function statusBadgeClass(status) {
  if (status === "completed") return "badge badge-success";
  if (status === "cancelled") return "badge badge-muted";
  if (status === "in_progress" || status === "accepted")
    return "badge badge-warn";
  return "badge";
}

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [filters, setFilters] = useState({ q: "", service: "all", city: "all" });
  const [workers, setWorkers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("find");

  const queryParams = useMemo(
    () => ({
      q: filters.q,
      service: filters.service,
      city: filters.city,
    }),
    [filters.q, filters.service, filters.city]
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    workersApi
      .list(queryParams)
      .then((data) => {
        if (active) setWorkers(data.workers || []);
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
  }, [queryParams]);

  useEffect(() => {
    jobsApi
      .list()
      .then((data) => setJobs(data.jobs || []))
      .catch(() => setJobs([]));
  }, []);

  return (
    <section className="dashboard section-sm">
      <div className="container">
        <header className="dashboard-head">
          <div>
            <span className="eyebrow">Customer dashboard</span>
            <h1>Hi, {user?.name?.split(" ")[0] || "there"}</h1>
            <p className="lead">
              Find vetted local workers and track your bookings in one place.
            </p>
          </div>
        </header>

        <div className="tabs" role="tablist">
          <button
            role="tab"
            aria-selected={tab === "find"}
            className={`tab ${tab === "find" ? "active" : ""}`}
            onClick={() => setTab("find")}
          >
            Find workers
          </button>
          <button
            role="tab"
            aria-selected={tab === "bookings"}
            className={`tab ${tab === "bookings" ? "active" : ""}`}
            onClick={() => setTab("bookings")}
          >
            My bookings ({jobs.length})
          </button>
        </div>

        {tab === "find" && (
          <>
            <FilterBar filters={filters} onChange={setFilters} />
            {error && (
              <div className="alert alert-error" style={{ marginTop: 12 }}>
                {error}
              </div>
            )}
            <div className="dashboard-grid" style={{ marginTop: 20 }}>
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="worker-card-skeleton" />
                ))
              ) : workers.length === 0 ? (
                <div className="card muted">
                  No workers found. Try changing the filters.
                </div>
              ) : (
                workers.map((w) => <WorkerCard key={w._id} worker={w} />)
              )}
            </div>
          </>
        )}

        {tab === "bookings" && (
          <div className="bookings-list">
            {jobs.length === 0 ? (
              <div className="card muted">
                You haven&apos;t booked any workers yet. Find one in the
                &quot;Find workers&quot; tab.
              </div>
            ) : (
              jobs.map((job) => (
                <div key={job._id} className="card booking-row">
                  <div>
                    <h3 style={{ margin: 0 }}>
                      {job.service}
                      {job.worker?.name ? ` - ${job.worker.name}` : ""}
                    </h3>
                    <p className="muted" style={{ margin: "4px 0" }}>
                      {job.description}
                    </p>
                    <p className="muted" style={{ margin: 0, fontSize: "0.85rem" }}>
                      {new Date(job.createdAt).toLocaleString()} &middot;{" "}
                      {job.address}
                    </p>
                  </div>
                  <span className={statusBadgeClass(job.status)}>
                    {STATUS_LABELS[job.status] || job.status}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
