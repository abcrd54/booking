"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function OrderPage() {
  const params = useSearchParams();
  const schedule_id = params.get("schedule_id");

  const [schedule, setSchedule] = useState<any>(null);

  useEffect(() => {
    if (!schedule_id) return;

    fetch(`/api/schedule/${schedule_id}`)
      .then((res) => res.json())
      .then(setSchedule);
  }, [schedule_id]);

  if (!schedule) {
    return <p className="p-4">Memuat jadwal...</p>;
  }

  return (
    <main className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-xl font-bold mb-4">Form Pemesanan</h1>

      <div className="bg-white p-4 rounded shadow mb-4">
        <p className="font-semibold">
          {schedule.routes.kota_asal} → {schedule.routes.kota_tujuan}
        </p>
        <p>Jam: {schedule.jam}</p>
        <p className="font-bold text-blue-600">
          Rp {schedule.harga.toLocaleString()}
        </p>
      </div>

      <form className="bg-white p-4 rounded shadow space-y-3">
        <input
          placeholder="Nama Lengkap"
          required
          className="w-full border p-2 rounded"
        />
        <input
          placeholder="NIK"
          required
          className="w-full border p-2 rounded"
        />
        <input
          placeholder="No HP"
          required
          className="w-full border p-2 rounded"
        />
        <textarea
          placeholder="Alamat"
          className="w-full border p-2 rounded"
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Lanjut Pembayaran
        </button>
      </form>
    </main>
  );
}
