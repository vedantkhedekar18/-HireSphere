/* Thin fetch wrapper that always sends/receives JSON and includes cookies. */

const API_BASE = "/api";

async function request(path, { method = "GET", body, headers } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(headers || {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  const text = await res.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch (_e) {
      data = { error: text };
    }
  }

  if (!res.ok) {
    const message = (data && data.error) || `Request failed (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: "POST", body }),
  patch: (path, body) => request(path, { method: "PATCH", body }),
  del: (path) => request(path, { method: "DELETE" }),
};

/* ---------- Specific helpers ---------- */
export const authApi = {
  register: (payload) => api.post("/auth/register", payload),
  login: (payload) => api.post("/auth/login", payload),
  logout: () => api.post("/auth/logout"),
  session: () => api.get("/auth/session"),
};

export const workersApi = {
  list: (params = {}) => {
    const q = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v != null && v !== "") q.set(k, v);
    });
    const qs = q.toString();
    return api.get(`/workers${qs ? `?${qs}` : ""}`);
  },
  get: (id) => api.get(`/workers/${id}`),
  setAvailability: (id, available) =>
    api.patch(`/workers/${id}/status`, { available }),
  setHourlyRate: (id, hourlyRate) =>
    api.patch(`/workers/${id}/rate`, { hourlyRate }),
};

export const jobsApi = {
  list: () => api.get("/jobs"),
  create: (payload) => api.post("/jobs", payload),
  get: (id) => api.get(`/jobs/${id}`),
  update: (id, payload) => api.patch(`/jobs/${id}`, payload),
};

export const reviewsApi = {
  create: (payload) => api.post("/reviews", payload),
  forWorker: (workerId) => api.get(`/reviews/worker/${workerId}`),
};

export const predictApi = {
  predict: (features) => api.post("/predict", { features }),
};
