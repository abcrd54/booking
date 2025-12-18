"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Hasil() {
  const params = useSearchParams();
  const router = useRouter();

  const asal = params.get("asal");
  const tujuan = params.get("tujuan");
  const tanggal = params.get("tanggal");

  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    if (!asal || !tujuan || !tanggal) return;

    supabase
      .from("schedules")
      .select(`
        id,
        tanggal,
        jam,
        harga,
        routes!inner (
          kota_asal,
          kota_tujuan
        )
      `)
      .eq("routes.kota_asal", asal)
      .eq("routes.kota_tujuan", tujuan)
      .eq("tanggal", tanggal)
      .then(({ data }) => {
        setData(data || []);
      });
  }, [asal, tujuan, tanggal]);

  return (
    <main className="p-4 bg-gray-100 min-h-screen">
      <h1 className="font-bold text-lg mb-3">
        Jadwal {asal} → {tujuan}
      </h1>

      {data.length === 0 && (
        <p className="text-gray-600">
          Jadwal tidak ditemukan
        </p>
      )}

      <div className="space-y-3">
        {data.map((j) => (
          <div
            key={j.id}
            className="bg-white p-3 rounded shadow flex justify-between items-center"
          >
            <div>
              <div className="font-semibold">
                {j.jam}
              </div>
              <div className="text-sm text-gray-600">
                Rp {j.harga.toLocaleString()}
              </div>
            </div>

            <button
              onClick={() =>
                router.push(`/booking?id=${j.id}`)
              }
              className="bg-green-600 text-white px-3 py-1 rounded text-sm"
            >
              Pesan
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
