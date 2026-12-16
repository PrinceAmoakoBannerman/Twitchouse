import { useEffect, useState } from "react";

const BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export function mediaUrl(path) {
  if (!path) return "";
  return path.startsWith("http") ? path : `${BASE}${path}`;
}

export async function getJSON(path) {
  const res = await fetch(`${BASE}/api/${path}`);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export async function postJSON(path, body) {
  let res;
  try {
    res = await fetch(`${BASE}/api/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    const err = new Error("Network error");
    err.fields = {};
    throw err;
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error("Submission failed");
    err.fields = data;
    err.status = res.status;
    throw err;
  }
  return data;
}

/**
 * Load data from the API. While loading, or if the API can't be reached,
 * `data` is the fallback, so pages never show up empty.
 */
export function useApi(path, fallback) {
  const [state, setState] = useState({ data: fallback, loading: true, error: null });
  useEffect(() => {
    let alive = true;
    getJSON(path)
      .then((data) => alive && setState({ data: Array.isArray(data) && !data.length && fallback ? fallback : data, loading: false, error: null }))
      .catch((error) => alive && setState({ data: fallback, loading: false, error }));
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);
  return state;
}
