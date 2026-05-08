import "./Services.css";

const SERVICES = [
  {
    name: "Plumber",
    desc: "Leaks, pipes, bathroom & kitchen fittings.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 6V3h-4v3H7v4H4v4h3v4h3v3h4v-3h3v-4h3v-4h-3V6zm-2 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8" />
      </svg>
    ),
  },
  {
    name: "Electrician",
    desc: "Wiring, switchboards, inverters and more.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66L13 2h1l-1 7h3.5c.49 0 .56.33.47.51z" />
      </svg>
    ),
  },
  {
    name: "Carpenter",
    desc: "Furniture, doors, modular kitchens.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 17h18v2H3zm2.6-9.2 1.4-1.4 4.9 4.9-1.4 1.4zM12 4l8 8-3 3-8-8z" />
      </svg>
    ),
  },
  {
    name: "Painter",
    desc: "Interior, exterior and texture finishes.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18 4V3a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1V8h1v4H9v9a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-7h8V4z" />
      </svg>
    ),
  },
  {
    name: "AC Technician",
    desc: "Service, repair, gas refill, installation.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 6h18v4H3zm0 6h18v2H3zm2 4h14v2H5z" />
      </svg>
    ),
  },
  {
    name: "Cleaner",
    desc: "Deep cleaning, sofa, kitchen, bathroom.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 7h-4V4a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v3H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1m-8-2h2v2h-2zm0 14H7v-3h4zm6 0h-4v-3h4z" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="services-head text-center">
          <span className="eyebrow">Services</span>
          <h2>Help with anything around the home</h2>
          <p className="lead">
            Whatever needs fixing, building or cleaning — find the right
            professional in minutes.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((s) => (
            <div key={s.name} className="service-card">
              <span className="service-icon" aria-hidden="true">
                {s.icon}
              </span>
              <h3>{s.name}</h3>
              <p className="muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
