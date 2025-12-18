import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  const { kota_asal, kota_tujuan, tanggal,tipe } = await req.json();

 const { data } = await supabase
  .from("schedules")
  .select(`
    id,
    jam,
    harga,
    armadas (
      no_polisi,
      tipe,
      kapasitas,
      drivers (
        nama,
        no_hp
      )
    ),
    routes (
      kota_asal,
      kota_tujuan
    )
  `)
  .eq("routes.kota_asal", kota_asal)
  .eq("routes.kota_tujuan", kota_tujuan)
  .eq("tanggal", tanggal)
  .eq("armadas.tipe", tipe);


  return Response.json(data ?? []);
}
