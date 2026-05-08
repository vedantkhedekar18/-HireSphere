import "./FilterBar.css";

export const SERVICES = [
  "Plumber",
  "Electrician",
  "Carpenter",
  "Painter",
  "AC Technician",
  "Cleaner",
];

export const CITIES = ["Mumbai", "Pune", "Bangalore", "Delhi"];

export default function FilterBar({ filters, onChange }) {
  const update = (patch) => onChange({ ...filters, ...patch });

  return (
    <div className="filter-bar card">
      <div className="filter-bar-grid">
        <div className="field">
          <label htmlFor="q">Search</label>
          <input
            id="q"
            className="input"
            type="search"
            placeholder="Name, service, or skill"
            value={filters.q || ""}
            onChange={(e) => update({ q: e.target.value })}
          />
        </div>

        <div className="field">
          <label htmlFor="service">Service</label>
          <select
            id="service"
            className="select"
            value={filters.service || "all"}
            onChange={(e) => update({ service: e.target.value })}
          >
            <option value="all">All services</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="city">City</label>
          <select
            id="city"
            className="select"
            value={filters.city || "all"}
            onChange={(e) => update({ city: e.target.value })}
          >
            <option value="all">All cities</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="field filter-bar-reset">
          <label className="sr-only">Reset</label>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => onChange({ q: "", service: "all", city: "all" })}
          >
            Reset filters
          </button>
        </div>
      </div>
    </div>
  );
}
