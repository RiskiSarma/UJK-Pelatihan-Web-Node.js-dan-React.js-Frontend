export default function Toast({ message, type = "success" }) {
  const warna =
    type === "success"
      ? "bg-emerald-600"
      : "bg-red-600";

  return (
    <div
      className={`fixed bottom-6 right-6 z-[60] rounded-xl px-5 py-3 text-sm font-medium text-white shadow-lg ${warna}`}
      role="status"
    >
      {message}
    </div>
  );
}
