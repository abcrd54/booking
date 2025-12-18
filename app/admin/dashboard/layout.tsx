"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    const isLogin = localStorage.getItem("admin_login");
    if (isLogin !== "true") {
      router.replace("/admin/auth/login");
    }
  }, [router]);

  function logout() {
    localStorage.removeItem("admin_login");
    router.push("/admin/auth/login");
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-700 text-white flex flex-col">
        <div className="p-4 font-bold text-lg border-b border-blue-500">
          PO MAJU JAYA
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => router.push("/admin/dashboard")}
            className="w-full text-left px-3 py-2 rounded hover:bg-blue-600"
          >
            Dashboard
          </button>

          <button
            onClick={() => router.push("/admin/dashboard/armada")}
            className="w-full text-left px-3 py-2 rounded hover:bg-blue-600"
          >
            Armada
          </button>

           <button
            onClick={() => router.push("/admin/dashboard/driver")}
            className="w-full text-left px-3 py-2 rounded hover:bg-blue-600"
          >
            Driver
          </button>

          <button
            onClick={() => router.push("/admin/dashboard/routes")}
            className="w-full text-left px-3 py-2 rounded hover:bg-blue-600"
          >
            Route
          </button>

          <button
            onClick={() => router.push("/admin/dashboard/schedules")}
            className="w-full text-left px-3 py-2 rounded hover:bg-blue-600"
          >
            Jadwal
          </button>

        </nav>

        <div className="p-4 border-t border-blue-500">
          <button
            onClick={logout}
            className="w-full bg-red-500 hover:bg-red-600 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
