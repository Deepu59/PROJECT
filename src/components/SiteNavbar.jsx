import { useEffect, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";

import { auth } from "../lib/firebase";
import logo from "../pages/home/logo_png.png";

const navLink = ({ isActive }) =>
  (isActive ? "text-blue-600" : "text-slate-600") +
  " relative text-sm font-semibold transition hover:text-slate-950";

export default function SiteNavbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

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

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="MyStudyLife"
            className="h-10 w-auto object-contain"
          />
        </NavLink>

        {/* Links (public always) */}
        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={navLink}>Home</NavLink>
          <NavLink to="/about" className={navLink}>About</NavLink>
          <NavLink to="/contact" className={navLink}>Contact</NavLink>

          {/* Dashboard only when logged in */}
          {user ? (
            <NavLink to="/dashboard" className={navLink}>
              Dashboard
            </NavLink>
          ) : null}
        </nav>

        {/* Right buttons */}
        <div className="flex items-center gap-3">
          {!user ? (
            <>
              {/* If you don't have a separate signup page, point Sign Up to /login */}
              <Link
                to="/signup"
                className="hidden rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-600 sm:inline-flex"
              >
                Sign Up
              </Link>

              <Link
                to="/login"
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Log in
              </Link>
            </>
          ) : (
            <>
              <div className="hidden sm:flex items-center gap-2">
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

              <button
                onClick={handleLogout}
                className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}