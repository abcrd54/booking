"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminSchedules() {
  const [routes, setRoutes] = useState<any[]>([]);
  const [schedules, setSchedules] = useState<any[]>([]);
  const [form, setForm] = useState({
    route_id: "",
    tanggal: "",
    jam: "",
    harga: "",
  });

  async function loadRoutes() {
    const { data } = await supabase
      .from("routes")
      .select("id, kota_asal, kota_tujuan")
      .order("kota_asal");

    setRoutes(data || []);
  }

  async function loadSchedules() {
    const { data } = await supabase
      .from("schedules")
      .select(`
        id,
        tanggal,
        jam,
        harga,
        routes (
          kota_asal,
          kota_tujuan
        )
      `)
      .order("tanggal", { ascending: true });

    setSchedules(data || []);
  }

  async function tambahSchedule(e: any) {
    e.preventDefault();

    await supabase.from("schedules").insert([
      {
        route_id: form.route_id,
        tanggal: form.tanggal,
        jam: form.jam,
        harga: Number(form.harga),
      },
    ]);

    setForm({
      route_id: "",
      tanggal: "",
      jam: "",
      harga: "",
    });

    loadSchedules();
  }

  async function hapusSchedule(id: string) {
    if (!confirm("Hapus jadwal ini?")) return;
    await supabase.from("schedules").delete().eq("id", id);
    loadSchedules();
  }

  useEffect(() => {
    loadRoutes();
    loadSchedules();
  }, []);

  return (
    <main className="text-black p-4 space-y-5">
      <h1 className="text-xl font-bold">Admin – Jadwal Bus</h1>

      {/* FORM INPUT */}
      <form
        onSubmit={tambahSchedule}
        className="bg-white p-4 rounded shadow space-y-3"
      >
        <select
          className="w-full border p-2 rounded"
          value={form.route_id}
          onChange={(e) =>
            setForm({ ...form, route_id: e.target.value })
          }
          required
        >
          <option value="">Pilih Route</option>
          {routes.map((r) => (
            <option key={r.id} value={r.id}>
              {r.kota_asal} → {r.kota_tujuan}
            </option>
          ))}
        </select>

        <input
          type="date"
          className="w-full border p-2 rounded"
          value={form.tanggal}
          onChange={(e) =>
            setForm({ ...form, tanggal: e.target.value })
          }
          required
        />

        <input
          type="time"
          className="w-full border p-2 rounded"
          value={form.jam}
          onChange={(e) =>
            setForm({ ...form, jam: e.target.value })
          }
          required
        />

        <input
          type="number"
          placeholder="Harga"
          className="w-full border p-2 rounded"
          value={form.harga}
          onChange={(e) =>
            setForm({ ...form, harga: e.target.value })
          }
          required
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Simpan Jadwal
        </button>
      </form>

      {/* LIST JADWAL */}
      <div className="bg-white p-4 rounded shadow space-y-3">
        <h2 className="font-semibold">Daftar Jadwal</h2>

        {schedules.map((s) => (
          <div
            key={s.id}
            className="flex justify-between items-center border p-2 rounded"
          >
            <div>
              <div className="font-semibold">
                {s.routes.kota_asal} → {s.routes.kota_tujuan}
              </div>
              <div className="text-sm text-gray-600">
                {s.tanggal} | {s.jam} | Rp{" "}
                {s.harga.toLocaleString()}
              </div>
            </div>

            <button
              onClick={() => hapusSchedule(s.id)}
              className="text-red-600 text-sm"
            >
              Hapus
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
