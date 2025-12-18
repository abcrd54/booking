"use client";

import { useEffect, useState } from "react";
import SearchForm from "./components/SearchForm";
import ScheduleResult from "./components/ScheduleResult";

export default function Home() {
  const [routes, setRoutes] = useState<any[]>([]);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/routes")
      .then((res) => res.json())
      .then(setRoutes);
  }, []);

  async function handleSearch(payload: any) {
    setLoading(true);
    setData([]);

    const res = await fetch("/api/schedule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setData(await res.json());
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-black text-xl font-bold text-center mb-4">
        Cari Jadwal PO Maju Jaya
      </h1>

      <SearchForm
        routes={routes}
        onSearch={handleSearch}
        loading={loading}
      />

      <ScheduleResult data={data} loading={loading} />
    </main>
  );
}
