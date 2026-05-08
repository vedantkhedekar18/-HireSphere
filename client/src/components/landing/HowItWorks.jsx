import "./HowItWorks.css";

const STEPS = [
  {
    n: "01",
    title: "Tell us what you need",
    desc: "Pick a service category and share a few details about the job.",
  },
  {
    n: "02",
    title: "Compare workers nearby",
    desc: "Browse vetted profiles, ratings, prices and live availability.",
  },
  {
    n: "03",
    title: "Book and get it done",
    desc: "Send a request, agree on a time and pay only after the work is done.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="how section">
      <div className="container">
        <div className="how-head">
          <span className="eyebrow">How it works</span>
          <h2 className="text-balance">From request to done in three steps</h2>
        </div>
        <ol className="how-steps">
          {STEPS.map((s) => (
            <li key={s.n} className="how-step">
              <span className="how-number">{s.n}</span>
              <h3>{s.title}</h3>
              <p className="muted">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
