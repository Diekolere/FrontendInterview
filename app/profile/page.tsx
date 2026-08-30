import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";
import LogoutButton from "./LogoutButton";

type TokenPayload = {
  userId: string;
  email: string;
  name: string;
};

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  let user: TokenPayload;
  try {
    user = jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload;
  } catch {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[#FCFAF4] text-[#091F1A]">
      {/* Top nav */}
      <nav className="flex items-center justify-between px-5 sm:px-8 py-5 border-b border-[#E4E5DF] bg-[#FCFAF4]">
        <div className="text-lg font-semibold text-[#006251] tracking-tight">Bullafric</div>
        <LogoutButton />
      </nav>

      <div className="max-w-3xl mx-auto p-5 sm:p-8 space-y-5 sm:space-y-6">
        {/* Profile card */}
        <div className="bg-white rounded-2xl border border-[#E4E5DF] p-5 sm:p-6 flex items-center gap-4 shadow-[0_8px_30px_rgba(9,31,26,0.04)]">
          <div className="w-14 h-14 rounded-full bg-[#E2F3EC] text-[#006251] flex items-center justify-center text-lg font-semibold shrink-0">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-lg font-semibold text-[#091F1A]">{user.name}</h1>
            <p className="text-[#5E6D67] text-sm break-all">{user.email}</p>
          </div>
        </div>

        {/* Balance card */}
        <div className="bg-[#006251] rounded-2xl p-6 sm:p-7 text-white shadow-[0_12px_30px_rgba(0,98,81,0.12)]">
          <p className="text-[#E2F3EC] text-sm mb-1">Wallet balance</p>
          <p className="text-3xl font-semibold">₦0.00</p>
          <p className="text-[#E2F3EC] text-xs mt-2">Mock balance — no live transactions in this build</p>
        </div>

        {/* Account details */}
        <div className="bg-white rounded-2xl border border-[#E4E5DF] p-5 sm:p-6 shadow-[0_8px_30px_rgba(9,31,26,0.04)]">
          <h2 className="text-sm font-semibold text-[#091F1A] mb-4">Account details</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between gap-4 flex-wrap border-b border-[#E4E5DF] pb-3">
              <span className="text-[#5E6D67]">Full name</span>
              <span className="text-[#091F1A] font-medium text-right">{user.name}</span>
            </div>
            <div className="flex justify-between gap-4 flex-wrap border-b border-[#E4E5DF] pb-3">
              <span className="text-[#5E6D67]">Email</span>
              <span className="text-[#091F1A] font-medium text-right break-all">{user.email}</span>
            </div>
            <div className="flex justify-between gap-4 flex-wrap">
              <span className="text-[#5E6D67]">User ID</span>
              <span className="text-[#091F1A] font-mono text-xs text-right break-all">{user.userId}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}