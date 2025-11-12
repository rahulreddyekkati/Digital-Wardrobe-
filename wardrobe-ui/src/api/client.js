const API_BASE = import.meta.env.VITE_API_BASE?.replace(/\/$/, "") || "";

export async function api(path, { method = "GET", token, json, form } = {}) {
    const url = `${API_BASE}${path}`;
    const headers = {};
    let body;

    if (json) {
        headers["Content-Type"] = "application/json";
        body = JSON.stringify(json);
    }
    if (form) {
        body = form; 
    }
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const res = await fetch(url, { method, headers, body });
    const text = await res.text();
    const data = text ? JSON.parse(text) : null;

    if (!res.ok) {
        throw new Error(data?.error || `HTTP ${res.status}`);
    }
    return data;
}

export const apiBase = API_BASE;