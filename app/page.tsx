import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FCFAF4] text-[#091F1A] overflow-x-hidden">
      {/* Nav */}
      <header className="max-w-5xl mx-auto px-5 py-6 flex items-center justify-between">
        <span className="font-display font-semibold text-base text-[#006251]">
          Bullafric Access
        </span>
        <Link
          href="/login"
         className="text-sm font-medium border border-[#E4E5DF] rounded-full px-4 py-2 shadow-md hover:bg-[#E2F3EC] hover:shadow-lg transition-all duration-200"
        >
          Sign in
        </Link>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-5 pt-10 sm:pt-20 pb-16">
        <p className="text-xs uppercase tracking-[0.2em] text-[#5E6D67] font-medium">
          Front-end technical assessment
        </p>
        <h1 className="font-display font-semibold text-3xl text-[#091F1A] sm:text-5xl leading-[1.15] sm:leading-[1.1] text-[#091F1A] mt-4">
        Simple, seamless access.
        </h1>
        <p className="text-base text-[#5E6D67] leading-relaxed mt-5 max-w-xl">
          Register with your email, log in again in one step, or continue with Google.
          Sessions persist, errors are explained in plain language, and every screen 
          works on mobile.
        </p>

        {/* CTA buttons — stack full-width on mobile, side by side from sm: up */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 mt-8">
          <Link
            href="/register"
            className="w-full sm:w-auto text-center bg-[#006251] text-white font-medium text-base rounded-lg px-7 py-3.5 hover:bg-[#004F42] transition-colors"
          >
            Create an account
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto text-center text-sm font-medium text-[#263934] hover:text-[#091F1A] transition-colors py-2"
          >
            I already have an account
          </Link>
        </div>

        {/* Feature grid */}
        <div className="grid gap-6 sm:grid-cols-3 mt-16">
          <div className="bg-white rounded-2xl p-5 border border-[#E4E5DF]">
            <div className="w-10 h-10 rounded-full bg-[#E2F3EC] flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-[#006251]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75l1.5 1.5 3.75-3.75M12 3l7.5 3v5.25c0 4.556-3.05 8.792-7.5 10.5-4.45-1.708-7.5-5.944-7.5-10.5V6L12 3z" />
              </svg>
            </div>
            <h3 className="font-display font-semibold text-base mb-1.5">Protected routes</h3>
            <p className="text-sm text-[#5E6D67] leading-relaxed">
              The profile page is only reachable with a valid session; everyone
              else is redirected to login.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E4E5DF]">
            <div className="w-10 h-10 rounded-full bg-[#E2F3EC] flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-[#006251]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-display font-semibold text-base mb-1.5">Clear feedback</h3>
            <p className="text-sm text-[#5E6D67] leading-relaxed">
              Inline validation and loading states for every success and
              failure path.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#E4E5DF]">
            <div className="w-10 h-10 rounded-full bg-[#E2F3EC] flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-[#006251]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <rect x="7" y="3" width="10" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 18h2" />
              </svg>
            </div>
            <h3 className="font-display font-semibold text-base mb-1.5">Responsive</h3>
            <p className="text-sm text-[#5E6D67] leading-relaxed">
              A single layout that adapts cleanly from small phones up to
              wide desktops.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E4E5DF]">
        <div className="max-w-5xl mx-auto px-5 py-8 text-center text-sm text-[#8B948E]">
          © 2026 Bullafric International Ltd
        </div>
      </footer>
    </div>
  );
}