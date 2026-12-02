import Modal from "./Modal.jsx";
import { formatTanggal, hitungUmur, inisial } from "../utils.js";

function Baris({ label, children }) {
  return (
    <div className="grid grid-cols-3 gap-3 py-3">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="col-span-2 text-sm font-medium text-slate-800">
        {children}
      </dd>
    </div>
  );
}

export default function DetailSiswaModal({ siswa, onClose, onEdit }) {
  return (
    <Modal title="Detail Siswa" onClose={onClose}>
      <div className="px-6 py-5">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-2xl font-bold text-white shadow-md">
            {inisial(siswa.nama_siswa)}
          </div>
          <h3 className="mt-3 text-xl font-semibold text-slate-800">
            {siswa.nama_siswa}
          </h3>
          <span className="mt-1 inline-flex rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
            {siswa.jurusan}
          </span>
        </div>

        <dl className="mt-5 divide-y divide-slate-100 rounded-xl bg-slate-50 px-4 ring-1 ring-slate-200">
          <Baris label="Kode Siswa">{siswa.kode_siswa}</Baris>
          <Baris label="Nama Siswa">{siswa.nama_siswa}</Baris>
          <Baris label="Alamat">{siswa.alamat_siswa}</Baris>
          <Baris label="Tanggal Lahir">
            {formatTanggal(siswa.tanggal_lahir)}
            <span className="ml-2 font-normal text-slate-500">
              ({hitungUmur(siswa.tanggal_lahir)})
            </span>
          </Baris>
          <Baris label="Jurusan">{siswa.jurusan}</Baris>
        </dl>
      </div>

      <div className="flex justify-end gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4">
        <button
          onClick={onClose}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
        >
          Tutup
        </button>
        <button
          onClick={onEdit}
          className="rounded-lg bg-amber-500 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-amber-600"
        >
          Edit Data
        </button>
      </div>
    </Modal>
  );
}
