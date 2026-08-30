//handles the login screen

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  //this updates the form state anytime the user types in either field
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    //this checks both fields are filled before even calling the server
    if (!form.email || !form.password) {
      setError("Please enter both your email and password.");
      return;
    }

    setLoading(true);

    //this sends the credentials to the login route, which checks the email and password against the simulated database
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      //this shows whatever specific error the server sent back, like "No account found" or "Incorrect password"
      setError(data.error || "Something went wrong. Please try again.");
      return;
    }

    //this only runs if login actually worked, so the cookie is already set by the server at this point
    router.push("/profile");
  };

  return (
    <div className="min-h-screen flex bg-[#FCFAF4]">
      {/* Left brand panel — hidden on mobile */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#006251] flex-col justify-between p-12 text-white">
        <div className="text-xl font-semibold tracking-tight">Bullafric</div>
        <div>
          <h1 className="text-3xl font-semibold leading-snug mb-3">
            Welcome back.
          </h1>
          <p className="text-[#E2F3EC] text-sm max-w-sm">
            Log in to check your balance, send money, and view your transaction history.
          </p>
        </div>
        <div className="text-xs text-[#E2F3EC]">© 2026 Bullafric International Ltd</div>
      </div>

      {/* Right form panel */}
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <h2 className="text-2xl font-semibold text-[#091F1A] mb-1">Log in</h2>
          <p className="text-[#5E6D67] text-sm mb-8">Enter your details to continue.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#091F1A] mb-1">Email</label>
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#E4E5DF] bg-white px-3 py-2 text-sm text-[#091F1A] placeholder:text-[#5E6D67] focus:outline-none focus:ring-2 focus:ring-[#006251] focus:border-[#006251]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#091F1A] mb-1">Password</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-[#E4E5DF] bg-white px-3 py-2 pr-10 text-sm text-[#091F1A] placeholder:text-[#5E6D67] focus:outline-none focus:ring-2 focus:ring-[#006251] focus:border-[#006251]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  title={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-[#5E6D67] hover:text-[#006251] transition-colors"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.75C2.73 10.2 2 12 2 12s3.5 7 10 7c1.75 0 3.25-.48 4.52-1.2M9.88 4.73C10.55 4.53 11.26 4.43 12 4.43c6.5 0 10 7.57 10 7.57a18.3 18.3 0 0 1-2.13 2.92M3 3l18 18M10.59 10.59a2 2 0 0 0 2.82 2.82" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="2.75" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* this only shows up when there is actually an error to display */}
            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#006251] text-white text-sm font-medium rounded-lg py-2.5 hover:bg-[#004F42] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>

          <p className="text-sm text-[#5E6D67] mt-6 text-center">
            Don't have an account?{" "}
            <a href="/register" className="text-[#006251] font-medium hover:underline">
              Create an Account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

//this page collects email and password, sends them to the login route, and shows the exact error the server returns if something's wrong ,like wrong password or no account found