import { Link, Outlet, useLocation } from "react-router-dom";
import SiteNavbar from "../components/SiteNavbar";

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-2 sm:items-end lg:px-8">
        <div>
          <Link to="/" className="text-lg font-black tracking-tight text-slate-950">StudyFlow</Link>
          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">A calmer way to plan study time, manage assignments, and make progress.</p>
          <p className="mt-5 text-xs text-slate-400">© {new Date().getFullYear()} StudyFlow. Built for focused students.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-600 sm:justify-end">
          <Link to="/tour" className="transition hover:text-blue-700">Product</Link>
          <Link to="/about" className="transition hover:text-blue-700">About</Link>
          <Link to="/contact" className="transition hover:text-blue-700">Contact</Link>
          <a className="transition hover:text-blue-700" href="/LICENSE">MIT License</a>
        </div>
      </div>
    </footer>
  );
}

export default function SiteLayout() {
  const { pathname } = useLocation();
  const isDashboard = pathname.startsWith("/dashboard");

  return (
    <div className="min-h-screen bg-slate-50">
      {!isDashboard && <SiteNavbar />}
      <Outlet />
      {!isDashboard && <Footer />}
    </div>
  );
}