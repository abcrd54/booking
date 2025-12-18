"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AdminRoutes() {
  const [routes, setRoutes] = useState<any[]>([]);
  const [form, setForm] = useState({
    kota_asal: "",
    kota_tujuan: "",
  });

  async function loadRoutes() {
    const { data } = await supabase
      .from("routes")
      .select("*")
      .order("created_at", { ascending: false });

    setRoutes(data || []);
  }

  async function tambahRoute(e: any) {
    e.preventDefault();
    await supabase.from("routes").insert([form]);
    setForm({ kota_asal: "", kota_tujuan: "" });
    loadRoutes();
  }

  async function hapusRoute(id: string) {
    if (!confirm("Hapus route ini?")) return;
    await supabase.from("routes").delete().eq("id", id);
    loadRoutes();
  }

  useEffect(() => {
    loadRoutes();
  }, []);

  return (
    <>
      <h2 className="text-black text-xl font-bold mb-4">
        Master Route
      </h2>

      <form
        onSubmit={tambahRoute}
        className="text-black bg-white p-4 rounded shadow mb-6 space-y-2"
      >
        <input
          placeholder="Kota Asal"
          className="w-full border p-2 rounded"
          value={form.kota_asal}
          onChange={(e) =>
            setForm({ ...form, kota_asal: e.target.value })
          }
          required
        />

        <input
          placeholder="Kota Tujuan"
          className="w-full border p-2 rounded"
          value={form.kota_tujuan}
          onChange={(e) =>
            setForm({ ...form, kota_tujuan: e.target.value })
          }
          required
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Tambah Route
        </button>
      </form>

      <div className="text-black bg-white p-4 rounded shadow space-y-2">
        {routes.map((r) => (
          <div
            key={r.id}
            className="flex justify-between border p-2 rounded"
          >
            <span>
              {r.kota_asal} → {r.kota_tujuan}
            </span>
            <button
              onClick={() => hapusRoute(r.id)}
              className="text-red-600 text-sm"
            >
              Hapus
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
