import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import heroPhone from "../assets/hero-phone.png";

/* ---------- Service cards ki illustrations (SVG) ---------- */

function ArtHome() {
  return (
    <svg viewBox="0 0 120 84" className="h-full w-full" aria-hidden="true">
      <rect x="26" y="6" width="88" height="30" rx="9" fill="#fff" stroke="#D6DCF2" strokeWidth="2" />
      <path d="M38 27h64" stroke="#C3CCEA" strokeWidth="3" strokeLinecap="round" />
      <path d="M38 20h30" stroke="#E3E8F7" strokeWidth="3" strokeLinecap="round" />
      <circle cx="102" cy="17" r="3" fill="#22C0A8" />
      <rect x="34" y="46" width="52" height="18" rx="7" fill="#FFC21A" />
      <rect x="86" y="50" width="14" height="10" rx="2" fill="#8A93A8" />
      <path d="M100 55h14" stroke="#8A93A8" strokeWidth="3" strokeLinecap="round" />
      <rect x="46" y="60" width="14" height="22" rx="5" fill="#2B2F3A" />
      <rect x="40" y="50" width="22" height="4" rx="2" fill="#FFE08A" />
    </svg>
  );
}

function ArtHealth() {
  return (
    <svg viewBox="0 0 120 84" className="h-full w-full" aria-hidden="true">
      <path d="M44 6v24a16 16 0 0 0 32 0V6" fill="none" stroke="#2B2F3A" strokeWidth="5" strokeLinecap="round" />
      <circle cx="44" cy="6" r="4" fill="#8A93A8" />
      <circle cx="76" cy="6" r="4" fill="#8A93A8" />
      <path d="M60 46v10a18 18 0 0 0 36 0v-6" fill="none" stroke="#2B2F3A" strokeWidth="5" strokeLinecap="round" />
      <circle cx="96" cy="44" r="10" fill="#E8EBF5" stroke="#2B2F3A" strokeWidth="4" />
      <path d="M24 60c-6-6-2-13 4-13 3 0 5 2 6 4 1-2 3-4 6-4 6 0 10 7 4 13l-10 9z" fill="#FF5C8A" />
    </svg>
  );
}

function ArtBills() {
  return (
    <svg viewBox="0 0 120 84" className="h-full w-full" aria-hidden="true">
      <rect x="34" y="6" width="56" height="68" rx="7" fill="#fff" stroke="#D3E3FB" strokeWidth="2" />
      <text x="62" y="26" textAnchor="middle" fontSize="11" fontWeight="800" fill="#5B3DF5" fontFamily="sans-serif">BILL</text>
      <path d="M44 36h36M44 46h36M44 56h22" stroke="#DCE6F8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="88" cy="64" r="15" fill="#22C0A8" />
      <path d="M81 64l5 5 9-10" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArtTutor() {
  return (
    <svg viewBox="0 0 120 84" className="h-full w-full" aria-hidden="true">
      <rect x="26" y="62" width="76" height="12" rx="3" fill="#F59E0B" />
      <rect x="32" y="50" width="68" height="12" rx="3" fill="#5B3DF5" />
      <rect x="38" y="38" width="60" height="12" rx="3" fill="#EF4A6B" />
      <path d="M60 4l42 15-42 15-42-15z" fill="#3B2BB0" />
      <path d="M38 28v10c0 5 10 9 22 9s22-4 22-9V28l-22 8z" fill="#5B3DF5" />
      <path d="M102 19v18" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
      <circle cx="102" cy="40" r="4" fill="#F59E0B" />
    </svg>
  );
}

const CARDS = [
  { title: "Home Services", blurb: "AC, plumbing, electrical and cleaning", bg: "bg-[#F2F5FF]", icon: "wrench", Art: ArtHome },
  { title: "Health", blurb: "Doctor and lab appointments", bg: "bg-[#FFF0F5]", icon: "heart", Art: ArtHealth },
  { title: "Bills", blurb: "Utility bills paid for you", bg: "bg-[#EEF6FF]", icon: "bolt", Art: ArtBills },
  { title: "Tutoring", blurb: "Home tutors for every class", bg: "bg-[#FFF8EE]", icon: "book", Art: ArtTutor },
];

const STEPS = ["Requested", "Accepted", "On the way", "In Progress", "Completed"];

function TrackSteps({ current = 3 }) {
  return (
    <ol className="flex w-full items-start" aria-label="Booking progress">
      {STEPS.map((step, i) => {
        const done = i < current;
        const now = i === current;
        return (
          <li key={step} className="relative flex flex-1 flex-col items-center">
            {i > 0 && (
              <span className={`absolute left-[-50%] top-4 h-0.5 w-full ${i <= current ? "bg-[#5B3DF5]" : "bg-slate-200"}`} />
            )}
            <span
              className={`relative z-10 grid h-8 w-8 place-items-center rounded-full text-xs font-bold ${done || now ? "bg-[#5B3DF5] text-white" : "border-2 border-slate-300 bg-white text-slate-400"
                } ${now ? "ring-4 ring-[#5B3DF5]/20" : ""}`}
            >
              {done ? "✓" : i + 1}
            </span>
            <span className={`mt-2 text-center text-[11px] leading-tight ${done || now ? "font-semibold text-slate-800" : "text-slate-500"}`}>
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default function Landing() {
  return (
    <div id="top" className="min-h-screen bg-white font-body text-slate-800">

      {/* 1. Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5B3DF5] text-lg font-bold text-white">S</span>
            <span className="font-display text-xl font-bold text-slate-900">Sahulat</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex" aria-label="Main">
            <a href="#top" className="text-[#5B3DF5]">Home</a>
            <a href="#services" className="transition hover:text-[#5B3DF5]">Services</a>
            <a href="#track" className="transition hover:text-[#5B3DF5]">How it Works</a>
            <a href="#track" className="transition hover:text-[#5B3DF5]">Track Booking</a>
            <a href="#footer" className="transition hover:text-[#5B3DF5]">About Us</a>
            <a href="#footer" className="transition hover:text-[#5B3DF5]">Contact Us</a>
          </nav>

          <div className="flex gap-2 sm:gap-3">
            <Link to="/login" className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:px-5">
              Log in
            </Link>
            <Link
              to="/register"
              className="flex items-center gap-1 rounded-full bg-[#5B3DF5] px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-[#4a2ce6] sm:px-5"
            >
              Get Started <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden bg-[#F4EFFF] pb-20 pt-14 lg:pb-24 lg:pt-20">
        <div className="pointer-events-none absolute inset-0 -z-0" aria-hidden="true">
          <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-[#E0D4FF] opacity-60 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#D4E0FF] opacity-60 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E0D4FF] bg-white px-4 py-1.5 text-xs font-bold text-[#5B3DF5] shadow-sm">
              <Icon name="shieldCheck" className="h-4 w-4" /> Your Trusted Service Partner
            </div>

            <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 md:text-6xl lg:text-[4.5rem]">
              Get it done, <br />
              <span className="text-[#5B3DF5]">effortlessly.</span>
            </h1>

            <p className="max-w-lg text-lg font-medium leading-relaxed text-slate-600">
              From home repairs to health checkups, book top-rated services in seconds. Pay from your Sahulat wallet and
              track every step live.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/register"
                className="flex items-center gap-2 rounded-full bg-[#5B3DF5] px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-[#5B3DF5]/30 transition hover:bg-[#4a2ce6]"
              >
                Book a service <Icon name="arrow" className="h-5 w-5" />
              </Link>
              <a
                href="#services"
                className="flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-bold text-slate-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50"
              >
                Explore Services
              </a>
            </div>
          </div>

          <div className="relative flex justify-center">
            <img src={heroPhone} alt="Sahulat app on a phone" className="animate-float w-full max-w-xl object-contain drop-shadow-2xl" />
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold text-slate-900">
              <span className="inline-block h-5 w-2 rounded-full bg-[#5B3DF5]" /> Our Services
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-500">Everything you need, in one app</p>
          </div>
          <Link to="/register" className="flex items-center gap-1 text-sm font-bold text-[#5B3DF5] hover:underline">
            View all services <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ title, blurb, bg, icon, Art }) => (
            <Link
              key={title}
              to="/register"
              className={`group flex items-stretch justify-between gap-2 overflow-hidden rounded-2xl p-5 transition hover:shadow-md ${bg}`}
            >
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white shadow-sm">
                  <Icon name={icon} className="h-5 w-5 text-[#5B3DF5]" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">{title}</h3>
                <p className="mt-1 text-xs font-medium leading-relaxed text-slate-500">{blurb}</p>
                <span className="mt-auto flex items-center pt-3 text-xs font-bold text-slate-900 transition-colors group-hover:text-[#5B3DF5]">
                  Book now <Icon name="arrow" className="ml-1 h-3 w-3" />
                </span>
              </div>
              <div className="h-24 w-28 shrink-0 self-start transition-transform duration-300 group-hover:scale-105">
                <Art />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Track Booking Section */}
      <section id="track" className="mx-auto mb-12 max-w-7xl scroll-mt-20 px-4 py-4">
        <div className="grid items-center gap-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:grid-cols-3">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <span className="inline-block h-5 w-2 rounded-full bg-[#5B3DF5]" /> Track Your Booking
            </h2>
            <p className="mt-1 text-xs font-medium text-slate-500">Know the status of your booking in real-time.</p>
            <Link
              to="/login"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#5B3DF5] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#4a2ce6]"
            >
              Track Now <Icon name="arrow" className="h-3 w-3" />
            </Link>
          </div>
          <div className="w-full px-2 md:col-span-2 md:px-4">
            <TrackSteps current={3} />
          </div>
        </div>
      </section>

      {/* 5. Ready when you are (CTA) */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#5B3DF5] p-8 text-white shadow-xl md:flex-row md:p-10">
          <div>
            <h2 className="font-display text-2xl font-bold">Ready when you are.</h2>
            <p className="mt-1 text-sm font-medium text-[#E0D4FF]">Create a free account and book your first service in minutes.</p>
          </div>
          <Link
            to="/register"
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-2.5 text-sm font-bold text-[#5B3DF5] shadow-lg transition hover:bg-[#F4EFFF]"
          >
            Create Account <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 6. Footer */}
      <footer id="footer" className="border-t border-slate-100 py-8 text-center text-sm text-slate-500">
        Sahulat. Life made easy.
      </footer>
    </div>
  );
}