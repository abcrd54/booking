"use client";

import { useEffect, useState } from "react";
import DriverModal from "@/app/admin/components/DriverModal";

export default function DriverPage() {
  const [drivers, setDrivers] = useState<any[]>([]);
  const [open, setOpen] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/driver");
    setDrivers(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="font-bold text-xl">Driver</h1>
        <button
          onClick={() => setOpen(true)}
          className="bg-green-600 text-white px-3 py-1 rounded"
        >
          + Tambah Driver
        </button>
      </div>

      <table className="text-black w-full bg-white rounded shadow">
        <thead>
          <tr className="border-b">
            <th className="p-2">Nama</th>
            <th>Armada</th>
            <th>No HP</th>
          </tr>
        </thead>
        <tbody>
          {drivers.map((d) => (
            <tr key={d.id} className="border-b">
              <td className="p-2">{d.nama}</td>
              <td>{d.armadas?.no_polisi}</td>
              <td>{d.no_hp}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <DriverModal open={open} onClose={() => setOpen(false)} onSuccess={load} />
    </div>
  );
}
