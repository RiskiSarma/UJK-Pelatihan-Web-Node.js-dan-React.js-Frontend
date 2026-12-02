export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Terjadi kesalahan");
  return data;
}

export const getSiswa = () => request("/api/siswa");

export const createSiswa = (body) =>
  request("/api/siswa", { method: "POST", body: JSON.stringify(body) });

export const updateSiswa = (kode, body) =>
  request(`/api/siswa/${encodeURIComponent(kode)}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });

export const deleteSiswa = (kode) =>
  request(`/api/siswa/${encodeURIComponent(kode)}`, { method: "DELETE" });
