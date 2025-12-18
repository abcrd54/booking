import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const asal = searchParams.get("asal");
  const tujuan = searchParams.get("tujuan");
  const tanggal = searchParams.get("tanggal");

  const { data, error } = await supabase
    .from("schedules")
    .select(`
      id,
      tanggal,
      jam,
      harga,
      buses ( nama_bus, tipe, jumlah_kursi ),
      routes ( kota_asal, kota_tujuan )
    `)
    .eq("routes.kota_asal", asal)
    .eq("routes.kota_tujuan", tujuan)
    .eq("tanggal", tanggal);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json(data);
}
