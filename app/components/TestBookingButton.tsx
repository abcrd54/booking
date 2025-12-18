"use client";

export default function TestBookingButton() {
  async function testBooking() {
    const res = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nama: "Test User",
        alamat: "Jakarta",
        nik: "1234567890",
        no_hp: "08123456789",
        kursi: 1,
        schedule_id: null,
      }),
    });

    const data = await res.json();
    console.log(data);
    alert("Booking test terkirim, cek Supabase!");
  }

  return (
    <button
      onClick={testBooking}
      className="mt-4 bg-green-600 text-white p-2 rounded w-full"
    >
      Test Booking
    </button>
  );
}
