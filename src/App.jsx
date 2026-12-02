import { useEffect, useMemo, useState } from "react";
import {
  getSiswa,
  createSiswa,
  updateSiswa,
  deleteSiswa,
} from "./api.js";
import SiswaFormModal from "./components/SiswaFormModal.jsx";
import ConfirmDeleteModal from "./components/ConfirmDeleteModal.jsx";
import DetailSiswaModal from "./components/DetailSiswaModal.jsx";
import { formatTanggal, inisial } from "./utils.js";
import Toast from "./components/Toast.jsx";

export default function App() {
  const [siswa, setSiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cari, setCari] = useState("");
  const [formModal, setFormModal] = useState(null); // { mode, data }
  const [hapusTarget, setHapusTarget] = useState(null);
  const [detailTarget, setDetailTarget] = useState(null);
  const [toast, setToast] = useState(null);

  async function ambilData() {
    try {
      setError("");
      setSiswa(await getSiswa());
    } catch {
      setError("Gagal mengambil data. Pastikan backend sudah berjalan.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    ambilData();
  }, []);

  function tampilToast(message, type = "success") {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function handleSimpan(form) {
    if (formModal.mode === "edit") {
      await updateSiswa(formModal.data.kode_siswa, form);
      tampilToast("Data siswa berhasil diperbarui");
    } else {
      await createSiswa(form);
      tampilToast("Siswa baru berhasil ditambahkan");
    }
    setFormModal(null);
    ambilData();
  }

  async function handleHapus() {
    await deleteSiswa(hapusTarget.kode_siswa);
    setHapusTarget(null);
    tampilToast("Data siswa berhasil dihapus");
    ambilData();
  }

  const hasil = useMemo(() => {
    const q = cari.trim().toLowerCase();
    if (!q) return siswa;
    return siswa.filter((s) =>
      [s.kode_siswa, s.nama_siswa, s.alamat_siswa, s.jurusan]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [siswa, cari]);

  const jumlahJurusan = new Set(siswa.map((s) => s.jurusan.toLowerCase())).size;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600">
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6">
          <p className="text-sm font-medium text-indigo-200">Sistem Akademik</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
            Data Siswa
          </h1>
          <p className="mt-2 max-w-xl text-sm text-indigo-100">
            Kelola data siswa: tambah, ubah, dan hapus data dengan mudah.
          </p>
        </div>
      </header>

      <main className="mx-auto -mt-16 max-w-6xl px-4 pb-12 sm:px-6">
        {/* Statistik */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">Total Siswa</p>
            <p className="mt-1 text-3xl font-bold text-slate-800">
              {siswa.length}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">Jumlah Jurusan</p>
            <p className="mt-1 text-3xl font-bold text-slate-800">
              {jumlahJurusan}
            </p>
          </div>
        </div>

        {/* Kartu tabel */}
        <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="relative w-full sm:max-w-xs">
              <svg
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z"
                />
              </svg>
              <input
                value={cari}
                onChange={(e) => setCari(e.target.value)}
                placeholder="Cari nama, kode, jurusan..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              />
            </div>
            <button
              onClick={() => setFormModal({ mode: "tambah" })}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
              Tambah Siswa
            </button>
          </div>

          {error && (
            <div className="m-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
              {error}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">No</th>
                  <th className="px-5 py-3 font-semibold">Siswa</th>
                  <th className="px-5 py-3 font-semibold">Alamat</th>
                  <th className="px-5 py-3 font-semibold">Tanggal Lahir</th>
                  <th className="px-5 py-3 font-semibold">Jurusan</th>
                  <th className="px-5 py-3 text-right font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="px-5 py-12 text-center text-slate-500">
                      Memuat data...
                    </td>
                  </tr>
                ) : hasil.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-5 py-12 text-center text-slate-500">
                      {siswa.length === 0
                        ? "Belum ada data siswa. Klik “Tambah Siswa” untuk memulai."
                        : "Data tidak ditemukan."}
                    </td>
                  </tr>
                ) : (
                  hasil.map((s, i) => (
                    <tr key={s.kode_siswa} className="transition hover:bg-slate-50">
                      <td className="px-5 py-4 text-slate-500">{i + 1}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                            {inisial(s.nama_siswa)}
                          </div>
                          <div>
                            <p className="font-medium text-slate-800">
                              {s.nama_siswa}
                            </p>
                            <p className="text-xs text-slate-500">
                              {s.kode_siswa}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="max-w-xs px-5 py-4 text-slate-600">
                        {s.alamat_siswa}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                        {formatTanggal(s.tanggal_lahir)}
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full bg-violet-100 px-2.5 py-1 text-xs font-medium text-violet-700">
                          {s.jurusan}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setDetailTarget(s)}
                            className="rounded-lg bg-sky-100 px-3 py-1.5 text-xs font-medium text-sky-700 transition hover:bg-sky-200"
                          >
                            Lihat
                          </button>
                          <button
                            onClick={() =>
                              setFormModal({ mode: "edit", data: s })
                            }
                            className="rounded-lg bg-amber-100 px-3 py-1.5 text-xs font-medium text-amber-800 transition hover:bg-amber-200"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => setHapusTarget(s)}
                            className="rounded-lg bg-red-100 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-200"
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {detailTarget && (
        <DetailSiswaModal
          siswa={detailTarget}
          onClose={() => setDetailTarget(null)}
          onEdit={() => {
            setFormModal({ mode: "edit", data: detailTarget });
            setDetailTarget(null);
          }}
        />
      )}

      {formModal && (
        <SiswaFormModal
          mode={formModal.mode}
          initial={formModal.data}
          onClose={() => setFormModal(null)}
          onSubmit={handleSimpan}
        />
      )}

      {hapusTarget && (
        <ConfirmDeleteModal
          siswa={hapusTarget}
          onClose={() => setHapusTarget(null)}
          onConfirm={handleHapus}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
