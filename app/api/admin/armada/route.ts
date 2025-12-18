import { supabase } from "@/lib/supabase";

/**
 * GET → ambil semua armada
 */
export async function GET() {
  const { data, error } = await supabase
    .from("armadas")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json(data);
}

/**
 * POST → tambah armada
 */
export async function POST(req: Request) {
  const body = await req.json();

  const { no_polisi, tipe, kapasitas } = body;

  if (!no_polisi || !tipe || !kapasitas) {
    return Response.json(
      { error: "Data tidak lengkap" },
      { status: 400 }
    );
  }

  const { error } = await supabase.from("armadas").insert({
    no_polisi,
    tipe,
    kapasitas,
  });

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json({ success: true });
}
