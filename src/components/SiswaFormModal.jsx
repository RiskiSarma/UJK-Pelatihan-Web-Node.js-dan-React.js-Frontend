import { useState } from "react";
import Modal from "./Modal.jsx";

const FORM_KOSONG = {
  kode_siswa: "",
  nama_siswa: "",
  alamat_siswa: "",
  tanggal_lahir: "",
  jurusan: "",
};

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </span>
      {children}
    </label>
  );
}

export default function SiswaFormModal({ mode, initial, onClose, onSubmit }) {
  const isEdit = mode === "edit";
  const [form, setForm] = useState(
    isEdit
      ? {
          kode_siswa: initial.kode_siswa,
          nama_siswa: initial.nama_siswa,
          alamat_siswa: initial.alamat_siswa,
          tanggal_lahir: String(initial.tanggal_lahir).slice(0, 10),
          jurusan: initial.jurusan,
        }
      : FORM_KOSONG
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <Modal title={isEdit ? "Edit Data Siswa" : "Tambah Siswa Baru"} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className="space-y-4 px-6 py-5">
          {error && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Kode Siswa">
              <input
                name="kode_siswa"
                value={form.kode_siswa}
                onChange={handleChange}
                placeholder="Contoh: S001"
                maxLength={20}
                required
                disabled={isEdit}
                className={inputClass}
              />
            </Field>
            <Field label="Tanggal Lahir">
              <input
                type="date"
                name="tanggal_lahir"
                value={form.tanggal_lahir}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="Nama Siswa">
            <input
              name="nama_siswa"
              value={form.nama_siswa}
              onChange={handleChange}
              placeholder="Nama lengkap siswa"
              maxLength={100}
              required
              className={inputClass}
            />
          </Field>

          <Field label="Alamat">
            <textarea
              name="alamat_siswa"
              value={form.alamat_siswa}
              onChange={handleChange}
              placeholder="Alamat lengkap"
              rows={3}
              required
              className={inputClass}
            />
          </Field>

          <Field label="Jurusan">
            <input
              name="jurusan"
              value={form.jurusan}
              onChange={handleChange}
              placeholder="Contoh: Teknik Informatika"
              maxLength={100}
              required
              className={inputClass}
            />
          </Field>
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {saving ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Simpan"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
