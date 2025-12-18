"use client";

import { useState } from "react";

export default function ArmadaModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [noPolisi, setNoPolisi] = useState("");
  const [tipe, setTipe] = useState("");
  const [kapasitas, setKapasitas] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    await fetch("/api/admin/armada", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        no_polisi: noPolisi,
        tipe,
        kapasitas: Number(kapasitas),
      }),
    });

    setLoading(false);
    onSuccess();
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <form
        onSubmit={submit}
        className="text-black bg-white w-full max-w-md p-4 rounded shadow space-y-3"
      >
        <h2 className="font-bold text-lg">Tambah Armada</h2>

        <input
          placeholder="No Polisi"
          value={noPolisi}
          onChange={(e) => setNoPolisi(e.target.value)}
          required
          className="w-full border p-2 rounded"
        />

        <select
          value={tipe}
          onChange={(e) => setTipe(e.target.value)}
          required
          className="w-full border p-2 rounded"
        >
          <option value="">Pilih Tipe</option>
          <option value="bus">Bus</option>
          <option value="travel">Travel</option>
        </select>

        <input
          type="number"
          placeholder="Kapasitas"
          value={kapasitas}
          onChange={(e) => setKapasitas(e.target.value)}
          required
          className="w-full border p-2 rounded"
        />

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 border rounded"
          >
            Batal
          </button>
          <button
            disabled={loading}
            className="px-3 py-1 bg-blue-600 text-white rounded"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}
