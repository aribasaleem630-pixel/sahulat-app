import { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/client.js";
import usePolling from "../hooks/usePolling.js";
import Icon from "./Icon.jsx";
import { navFor } from "../utils/roles.js";
import { initials } from "../utils/services.js";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [unread, setUnread] = useState(0);

  usePolling(async () => {
    try {
      const { data } = await api.get("/notifications/unread-count");
      setUnread(data.count);
    } catch {
    }
  }, 10000, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">

          <Link to="/" className="group flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#0E6B53] to-emerald-600 font-display text-xl font-extrabold text-white shadow-lg shadow-[#0E6B53]/30 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105">
              S
            </span>
            <span className="font-display text-2xl font-extrabold tracking-tight text-[#0A4D3C]">
              Sahulat
            </span>
          </Link>

          {user && (
            <nav className="flex flex-wrap gap-1 rounded-full bg-slate-100/50 p-1 shadow-inner">
              {navFor(user.role).map(([to, label, icon]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/bookings"}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${isActive
                      ? "bg-white text-[#0E6B53] shadow-sm"
                      : "text-slate-600 hover:bg-white/60 hover:text-[#0E6B53]"
                    }`
                  }
                >
                  <Icon name={icon} className="h-4 w-4" />
                  {label}
                </NavLink>
              ))}
            </nav>
          )}

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <NavLink
                  to="/notifications"
                  className={`relative grid h-10 w-10 place-items-center rounded-full bg-white border border-slate-200 text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:text-brand hover:border-brand/30 ${unread > 0 ? "animate-pulse-ring" : ""}`}
                >
                  <Icon name="bell" />
                  {unread > 0 && (
                    <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gradient-to-br from-gold to-amber-400 px-1 text-xs font-bold text-ink shadow">
                      {unread}
                    </span>
                  )}
                </NavLink>

                <div className="hidden items-center gap-2.5 border-l border-slate-200 pl-3 sm:flex">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#DDEFE6] to-emerald-100 text-sm font-bold text-[#0A4D3C]">
                    {initials(user.name)}
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-semibold text-ink">{user.name}</p>
                    <p className="text-xs capitalize text-slate-500">{user.role}</p>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white border border-slate-200 text-slate-600 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:text-red-600 hover:border-red-200"
                >
                  <Icon name="logout" />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-ghost !px-4 !py-2 text-sm">Log in</Link>
                <Link to="/register" className="btn !px-4 !py-2 text-sm">Get started</Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div key={location.pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
    </div>
  );
}