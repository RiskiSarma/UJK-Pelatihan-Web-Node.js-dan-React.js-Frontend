export function formatTanggal(tgl) {
  if (!tgl) return "-";
  const [y, m, d] = String(tgl).slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function hitungUmur(tgl) {
  if (!tgl) return "-";
  const [y, m, d] = String(tgl).slice(0, 10).split("-").map(Number);
  const hariIni = new Date();
  let umur = hariIni.getFullYear() - y;
  const belumUlangTahun =
    hariIni.getMonth() + 1 < m ||
    (hariIni.getMonth() + 1 === m && hariIni.getDate() < d);
  if (belumUlangTahun) umur -= 1;
  return `${umur} tahun`;
}

export function inisial(nama) {
  return nama
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((k) => k[0].toUpperCase())
    .join("");
}
