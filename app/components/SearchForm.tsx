"use client";

import { useState } from "react";

type Route = {
  kota_asal: string;
  kota_tujuan: string;
};

type SearchData = {
  kota_asal: string;
  kota_tujuan: string;
  tanggal: string;
  tipe: "bus" | "travel";
};

type Props = {
  routes: Route[];
  onSearch: (data: SearchData) => void;
  loading: boolean;
};

export default function SearchForm({ routes, onSearch, loading }: Props) {
  const [asal, setAsal] = useState("");
  const [tujuan, setTujuan] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [tipe, setTipe] = useState<"" | "bus" | "travel">("");

  // Kota asal unik
  const kotaAsalList = Array.from(
    new Set(routes.map((r) => r.kota_asal))
  );

  // Kota tujuan berdasarkan asal (unik)
  const kotaTujuanList = Array.from(
    new Set(
      routes
        .filter((r) => r.kota_asal === asal)
        .map((r) => r.kota_tujuan)
    )
  );

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!asal || !tujuan || !tanggal || !tipe) return;

    onSearch({
      kota_asal: asal,
      kota_tujuan: tujuan,
      tanggal,
      tipe,
    });
  }

  return (
    <form
      onSubmit={submit}
      className="text-black bg-white p-4 rounded shadow space-y-3"
    >
      {/* Kota Asal */}
      <select
        value={asal}
        onChange={(e) => {
          setAsal(e.target.value);
          setTujuan(""); // reset tujuan jika asal berubah
        }}
        required
        className="w-full border p-2 rounded"
      >
        <option value="">Pilih Kota Asal</option>
        {kotaAsalList.map((k) => (
          <option key={k} value={k}>
            {k}
          </option>
        ))}
      </select>

      {/* Kota Tujuan */}
      <select
        value={tujuan}
        onChange={(e) => setTujuan(e.target.value)}
        required
        disabled={!asal}
        className="w-full border p-2 rounded disabled:bg-gray-100"
      >
        <option value="">Pilih Kota Tujuan</option>
        {kotaTujuanList.map((k) => (
          <option key={k} value={k}>
            {k}
          </option>
        ))}
      </select>

      {/* Tipe Armada */}
      <select
        value={tipe}
        onChange={(e) => setTipe(e.target.value as "bus" | "travel")}
        required
        className="w-full border p-2 rounded"
      >
        <option value="">Pilih Tipe Armada</option>
        <option value="bus">Bus</option>
        <option value="travel">Travel</option>
      </select>

      {/* Tanggal */}
      <input
        type="date"
        value={tanggal}
        onChange={(e) => setTanggal(e.target.value)}
        required
        className="w-full border p-2 rounded"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
      >
        {loading ? "Mencari..." : "Cari Jadwal"}
      </button>
    </form>
  );
}
