import { supabase } from "@/lib/supabase";

/**
 * GET → ambil semua armada
 */
export async function GET() {
  const { data, error } = await supabase
    .from("drivers")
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

  const { nama, nik, alamat, no_hp } = body;

  if (!nama || !nik || !alamat || !no_hp ) {
    return Response.json(
      { error: "Data tidak lengkap" },
      { status: 400 }
    );
  }

  const { error } = await supabase.from("drivers").insert({
    nama,
    nik,
    alamat,
    no_hp
  });

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json({ success: true });
}
