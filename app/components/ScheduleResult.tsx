"use client";

import { useRouter } from "next/navigation";

type Schedule = {
  id: string;
  jam: string;
  harga: number;
  routes: {
    kota_asal: string;
    kota_tujuan: string;
  };
  armada?: {
    tipe: "bus" | "travel";
    no_polisi: string;
  };
};

export default function ScheduleResult({
  data,
  loading,
}: {
  data: Schedule[];
  loading: boolean;
}) {
  const router = useRouter();

  if (loading) return null;

  if (!data || data.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-4">
        Jadwal tidak ditemukan
      </p>
    );
  }

  return (
    <div className="mt-4 space-y-3">
      {data.map((j) => (
        <div
          key={j.id}
          className="bg-white p-4 rounded shadow flex justify-between items-center"
        >
          {/* KIRI */}
          <div>
            <p className="font-semibold">
              {j.routes.kota_asal} → {j.routes.kota_tujuan}
            </p>

            <p className="text-sm text-gray-500">
              Jam: {j.jam}
            </p>

            {/* Tipe Armada */}
            {j.armada && (
              <span
                className={`inline-block mt-1 px-2 py-0.5 text-xs rounded
                  ${
                    j.armada.tipe === "bus"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-green-100 text-green-700"
                  }`}
              >
                {j.armada.tipe.toUpperCase()}
              </span>
            )}
          </div>

          {/* KANAN */}
          <div className="text-right">
            <p className="font-bold text-blue-600">
              Rp {j.harga.toLocaleString("id-ID")}
            </p>

            <button
              onClick={() =>
                router.push(`/order?schedule_id=${j.id}`)
              }
              className="mt-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
            >
              Pesan
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
