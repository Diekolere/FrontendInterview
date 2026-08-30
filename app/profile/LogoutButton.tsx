"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="border border-[#E4E5DF] bg-white text-[#006251] text-sm font-medium rounded-lg px-4 py-2 shadow-sm hover:bg-[#E2F3EC] hover:border-[#006251] transition-colors disabled:opacity-60"
    >
      {loading ? "Logging out..." : "Log out"}
    </button>
  );
}