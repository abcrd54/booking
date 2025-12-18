"use client";

import { useEffect, useState } from "react";

export default function DriverModal({
  open,
  onClose,
  onSuccess,
}: any) {
  const [armadas, setArmadas] = useState<any[]>([]);
  const [form, setForm] = useState({
    armada_id: "",
    nama: "",
    alamat: "",
    nik: "",
    no_hp: "",
  });

  useEffect(() => {
    fetch("/api/admin/armada")
      .then((r) => r.json())
      .then(setArmadas);
  }, []);

  if (!open) return null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    await fetch("/api/admin/driver", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    onSuccess();
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <form className="text-black bg-white w-full max-w-md p-4 rounded shadow space-y-3" onSubmit={submit}>
        <h2 className="font-bold text-lg">Tambah Driver</h2>

        {["nama", "alamat", "nik", "no_hp"].map((f) => (
          <input
            key={f}
            placeholder={f.toUpperCase()}
            value={(form as any)[f]}
            onChange={(e) =>
              setForm({ ...form, [f]: e.target.value })
            }
            required={f !== "alamat"}
            className="w-full border p-2 rounded"
          />
        ))}

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="border px-3 py-1 rounded">
            Batal
          </button>
          <button className="bg-blue-600 text-white px-3 py-1 rounded">
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}
