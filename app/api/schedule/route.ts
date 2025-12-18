import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  const { kota_asal, kota_tujuan, tanggal, tipe } = await req.json();

  /* ===============================
     1. Cari ROUTE
  =============================== */
  const { data: routes } = await supabase
    .from("routes")
    .select("id")
    .eq("kota_asal", kota_asal)
    .eq("kota_tujuan", kota_tujuan);

  console.log("ROUTES RESULT:", routes);

  if (!routes || routes.length === 0) {
    console.log("ROUTE TIDAK ADA");
    return Response.json([]);
  }

  const routeIds = routes.map((r) => r.id);
  console.log("ROUTE IDS:", routeIds);

  /* ===============================
     2. Cari ARMADA berdasarkan TIPE
  =============================== */
  const { data: armadas } = await supabase
    .from("armadas")
    .select("id")
    .eq("tipe", tipe);

  console.log("ARMADA RESULT:", armadas);

  if (!armadas || armadas.length === 0) {
    console.log("ARMADA TIDAK ADA");
    return Response.json([]);
  }

  const armadaIds = armadas.map((a) => a.id);
  console.log("ARMADA IDS:", armadaIds);

  /* ===============================
     3. Cari SCHEDULE
  =============================== */
  const { data: schedules, error } = await supabase
    .from("schedules")
    .select(`
      id,
      jam,
      harga,
      tanggal,
      routes (
        kota_asal,
        kota_tujuan
      ),
      armadas (
        no_polisi,
        tipe,
        kapasitas,
        drivers (
          nama,
          no_hp
        )
      )
    `)
    .in("route_id", routeIds)
    .in("armada_id", armadaIds)
    .eq("tanggal", tanggal);

  console.log("SCHEDULE RESULT:", schedules);

  if (error) {
    console.error("SCHEDULE ERROR:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(schedules ?? []);
}
