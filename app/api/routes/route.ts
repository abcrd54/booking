import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data } = await supabase
    .from("routes")
    .select("kota_asal, kota_tujuan");

  return Response.json(data ?? []);
}
