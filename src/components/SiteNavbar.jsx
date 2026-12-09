import { useEffect, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";

import { auth } from "../lib/firebase";
import logo from "../pages/home/logo_png.png";

const navLink = ({ isActive }) =>
  `${isActive ? "text-blue-700" : "text-slate-600"} text-sm font-semibold transition hover:text-blue-700`;

export default function SiteNavbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  async function handleLogout() {
    try {
      await signOut(auth);
      localStorage.removeItem("demo_user"); // optional
      navigate("/"); // after logout go public home
    } catch (err) {
      console.error(err);
      alert(err?.message || "Logout failed");
    }
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <NavLink to="/" onClick={closeMenu} className="flex items-center gap-3">
          <img
            src={logo}
            alt=""
            aria-hidden="true"
            className="h-9 w-auto object-contain"
          />
          <span className="hidden text-base font-black tracking-tight text-slate-950 sm:inline">StudyFlow</span>
        </NavLink>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          <NavLink to="/" end className={navLink}>Home</NavLink>
          <NavLink to="/tour" className={navLink}>Product</NavLink>
          <NavLink to="/about" className={navLink}>About</NavLink>
          <NavLink to="/contact" className={navLink}>Contact</NavLink>
          {user ? (
            <NavLink to="/dashboard" className={navLink}>
              Dashboard
            </NavLink>
          ) : null}
        </nav>

        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <Link
                to="/signup"
                className="hidden rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 sm:inline-flex"
              >
                Get started
              </Link>

              <Link
                to="/login"
                className="rounded-xl px-3 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 sm:px-4"
              >
                Log in
              </Link>
            </>
          ) : (
            <>
              <div className="hidden items-center gap-2 sm:flex">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="profile"
                    className="h-9 w-9 rounded-full"
                  />
                ) : null}
                <span className="max-w-[160px] truncate text-sm font-semibold text-slate-700">
                  {user.displayName || user.email}
                </span>
              </div>

              <button onClick={handleLogout} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100">
                Logout
              </button>
            </>
          )}

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100 md:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav id="mobile-navigation" aria-label="Mobile navigation" className={`${menuOpen ? "block" : "hidden"} border-t border-slate-200 bg-white px-5 py-4 md:hidden`}>
        <div className="mx-auto grid max-w-7xl gap-1">
          <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => `${navLink({ isActive })} rounded-lg px-3 py-2.5`}>Home</NavLink>
          <NavLink to="/tour" onClick={closeMenu} className={({ isActive }) => `${navLink({ isActive })} rounded-lg px-3 py-2.5`}>Product</NavLink>
          <NavLink to="/about" onClick={closeMenu} className={({ isActive }) => `${navLink({ isActive })} rounded-lg px-3 py-2.5`}>About</NavLink>
          <NavLink to="/contact" onClick={closeMenu} className={({ isActive }) => `${navLink({ isActive })} rounded-lg px-3 py-2.5`}>Contact</NavLink>
          {user ? (
            <NavLink to="/dashboard" onClick={closeMenu} className={({ isActive }) => `${navLink({ isActive })} rounded-lg px-3 py-2.5`}>Dashboard</NavLink>
          ) : null}
          {!user ? (
            <Link to="/signup" onClick={closeMenu} className="mt-2 rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white">Create a free account</Link>
          ) : null}
        </div>
      </nav>
    </header>
  );
}