export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">
        Dashboard Admin
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold text-gray-600">
            Total Route
          </h2>
          <p className="text-2xl font-bold mt-2">—</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold text-gray-600">
            Total Jadwal
          </h2>
          <p className="text-2xl font-bold mt-2">—</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold text-gray-600">
            Total Booking
          </h2>
          <p className="text-2xl font-bold mt-2">—</p>
        </div>
      </div>
    </div>
  );
}
