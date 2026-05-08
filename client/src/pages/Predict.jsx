import { useMemo, useState } from "react";
import { predictApi } from "../api.js";
import "./Predict.css";

const FIELDS = [
  { name: "months_as_customer", type: "number", required: true },
  { name: "age", type: "number", required: true },
  {
    name: "policy_state",
    type: "enum",
    required: true,
    options: ["OH", "IN", "IL", "NY", "PA", "SC", "VA", "WV", "NC", "MD"],
  },
  {
    name: "policy_csl",
    type: "enum",
    required: true,
    options: ["100/300", "250/500", "500/1000"],
  },
  {
    name: "policy_deductable",
    type: "enum",
    required: true,
    options: [500, 1000, 2000],
  },
  { name: "policy_annual_premium", type: "number", required: true },
  { name: "umbrella_limit", type: "number", required: true },
  {
    name: "insured_sex",
    type: "enum",
    required: true,
    options: ["MALE", "FEMALE"],
  },
  {
    name: "insured_education_level",
    type: "enum",
    required: true,
    options: ["High School", "College", "Associate", "Bachelor", "Masters", "MD", "PhD"],
  },
  {
    name: "insured_occupation",
    type: "enum",
    required: true,
    options: [
      "craft-repair",
      "machine-op-inspct",
      "sales",
      "armed-forces",
      "tech-support",
      "exec-managerial",
      "prof-specialty",
      "other-service",
      "transport-moving",
      "handlers-cleaners",
      "farming-fishing",
      "protective-serv",
      "priv-house-serv",
      "adm-clerical",
    ],
  },
  {
    name: "insured_hobbies",
    type: "enum",
    required: true,
    options: [
      "sleeping",
      "reading",
      "board-games",
      "bungie-jumping",
      "base-jumping",
      "polo",
      "hockey",
      "golf",
      "camping",
      "paintball",
      "skydiving",
      "surfing",
      "exercise",
      "hunting",
      "chess",
      "cross-fit",
      "kayaking",
      "movies",
      "dancing",
      "yachting",
    ],
  },
  {
    name: "insured_relationship",
    type: "enum",
    required: true,
    options: ["husband", "wife", "own-child", "other-relative", "unmarried", "not-in-family"],
  },
  { name: "capital-gains", type: "number", required: true },
  { name: "capital-loss", type: "number", required: true },
  {
    name: "incident_type",
    type: "enum",
    required: true,
    options: ["Single Vehicle Collision", "Multi-vehicle Collision", "Vehicle Theft", "Parked Car"],
  },
  {
    name: "collision_type",
    type: "enum",
    required: false,
    options: ["Front Collision", "Rear Collision", "Side Collision", "Unknown"],
  },
  {
    name: "incident_severity",
    type: "enum",
    required: true,
    options: ["Trivial Damage", "Minor Damage", "Major Damage", "Total Loss"],
  },
  {
    name: "authorities_contacted",
    type: "enum",
    required: false,
    options: ["Police", "Fire", "Ambulance", "Other", "Unknown"],
  },
  {
    name: "incident_state",
    type: "enum",
    required: true,
    options: ["OH", "IN", "IL", "NY", "PA", "SC", "VA", "WV", "NC", "MD"],
  },
  {
    name: "incident_city",
    type: "enum",
    required: true,
    options: ["Columbus", "Riverwood", "Arlington", "Springfield", "Hillsdale", "Northbend", "Meadowbrook"],
  },
  { name: "incident_hour_of_the_day", type: "number", required: true },
  {
    name: "number_of_vehicles_involved",
    type: "enum",
    required: true,
    options: [1, 2, 3, 4],
  },
  {
    name: "property_damage",
    type: "enum",
    required: false,
    options: ["YES", "NO", "Unknown"],
  },
  { name: "bodily_injuries", type: "number", required: true },
  { name: "witnesses", type: "number", required: true },
  {
    name: "police_report_available",
    type: "enum",
    required: false,
    options: ["YES", "NO", "Unknown"],
  },
  {
    name: "auto_make",
    type: "enum",
    required: true,
    options: [
      "Saab",
      "Mercedes",
      "Dodge",
      "Chevrolet",
      "Ford",
      "Toyota",
      "Honda",
      "BMW",
      "Audi",
      "Nissan",
      "Subaru",
      "Volkswagen",
      "Jeep",
      "Accura",
      "Pontiac",
    ],
  },
  { name: "auto_year", type: "number", required: true },
];

const TARGET_LABELS = ["not_fraud", "fraud"];

function toLabel(name) {
  return name
    .split("_")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
}

function defaultFormValues() {
  const out = {};
  for (const field of FIELDS) {
    if (field.type === "number") {
      out[field.name] = "";
      continue;
    }
    if (!field.required && field.options?.includes("Unknown")) {
      out[field.name] = "Unknown";
      continue;
    }
    out[field.name] = "";
  }
  return out;
}

function castEnumValue(field, rawValue) {
  if (rawValue === "") return rawValue;
  if (typeof field.options?.[0] === "number") return Number(rawValue);
  return rawValue;
}

export default function Predict() {
  const [form, setForm] = useState(defaultFormValues);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const grouped = useMemo(
    () => ({
      policy: FIELDS.slice(0, 7),
      insured: FIELDS.slice(7, 14),
      incident: FIELDS.slice(14, 26),
      vehicle: FIELDS.slice(26),
    }),
    []
  );

  const onChange = (field, rawValue) => {
    if (field.type === "number") {
      setForm((prev) => ({ ...prev, [field.name]: rawValue }));
      return;
    }
    setForm((prev) => ({ ...prev, [field.name]: castEnumValue(field, rawValue) }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    const features = {};
    for (const field of FIELDS) {
      const raw = form[field.name];
      if (field.type === "number") {
        if (raw === "" || raw == null) {
          if (field.required) {
            setError(`${toLabel(field.name)} is required.`);
            return;
          }
          continue;
        }
        const num = Number(raw);
        if (Number.isNaN(num)) {
          setError(`${toLabel(field.name)} must be a valid number.`);
          return;
        }
        features[field.name] = num;
        continue;
      }

      if ((raw === "" || raw == null) && field.required) {
        setError(`${toLabel(field.name)} is required.`);
        return;
      }
      if (raw !== "" && raw != null) {
        features[field.name] = raw;
      }
    }

    setSubmitting(true);
    try {
      const data = await predictApi.predict(features);
      setResult(data.prediction || null);
    } catch (err) {
      setError(err.message || "Prediction failed");
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setForm(defaultFormValues());
    setResult(null);
    setError("");
  };

  return (
    <section className="predict-page section-sm">
      <div className="container">
        <header className="dashboard-head">
          <span className="eyebrow">Internal tool</span>
          <h1>Fraud prediction</h1>
          <p className="lead">
            Enter claim details to classify the claim as <strong>{TARGET_LABELS[0]}</strong> or{" "}
            <strong>{TARGET_LABELS[1]}</strong>.
          </p>
        </header>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={onSubmit} className="card predict-form">
          {Object.entries(grouped).map(([groupName, fields]) => (
            <fieldset key={groupName} className="predict-fieldset">
              <legend>{toLabel(groupName)}</legend>
              <div className="predict-grid">
                {fields.map((field) => (
                  <div className="field" key={field.name}>
                    <label htmlFor={field.name}>
                      {toLabel(field.name)}
                      {field.required ? " *" : ""}
                    </label>
                    {field.type === "number" ? (
                      <input
                        id={field.name}
                        className="input"
                        type="number"
                        step="any"
                        required={field.required}
                        value={form[field.name]}
                        onChange={(e) => onChange(field, e.target.value)}
                      />
                    ) : (
                      <select
                        id={field.name}
                        className="select"
                        required={field.required}
                        value={form[field.name]}
                        onChange={(e) => onChange(field, e.target.value)}
                      >
                        <option value="">{field.required ? "Select one" : "Optional"}</option>
                        {field.options.map((opt) => (
                          <option key={String(opt)} value={String(opt)}>
                            {String(opt)}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                ))}
              </div>
            </fieldset>
          ))}

          <div className="row">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Predicting..." : "Run prediction"}
            </button>
            <button type="button" className="btn btn-outline" onClick={reset} disabled={submitting}>
              Reset
            </button>
          </div>
        </form>

        {result && (
          <div className="card predict-result">
            <h2 style={{ marginTop: 0 }}>Prediction result</h2>
            <p>
              Label:{" "}
              <span className={`badge ${result.label === "fraud" ? "badge-warn" : "badge-success"}`}>
                {result.label}
              </span>
            </p>
            {typeof result.confidence === "number" && (
              <p className="muted">Confidence: {(result.confidence * 100).toFixed(2)}%</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
