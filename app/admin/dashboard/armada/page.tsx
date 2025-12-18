"use client";

import { useEffect, useState } from "react";
import ArmadaModal from "@/app/admin/components/ArmadaModal";

export default function ArmadaPage() {
  const [armadas, setArmadas] = useState<any[]>([]);
  const [open, setOpen] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/armada");
    setArmadas(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="font-bold text-xl">Armada</h1>
        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          + Tambah Armada
        </button>
      </div>

      <table className="text-black w-full bg-white rounded shadow">
        <thead>
          <tr className="border-b">
            <th className="p-2 text-left">No Polisi</th>
            <th>Tipe</th>
            <th>Kapasitas</th>
          </tr>
        </thead>
        <tbody>
          {armadas.map((a) => (
            <tr key={a.id} className="border-b">
              <td className="p-2">{a.no_polisi}</td>
              <td>{a.tipe}</td>
              <td>{a.kapasitas}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ArmadaModal
        open={open}
        onClose={() => setOpen(false)}
        onSuccess={load}
      />
    </div>
  );
}
