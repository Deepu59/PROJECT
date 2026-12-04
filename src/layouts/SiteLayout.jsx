import { Outlet, useLocation } from "react-router-dom";
import SiteNavbar from "../components/SiteNavbar";

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>© {new Date().getFullYear()} StudyFlow. Built for focused students.</p>
        <p>
          Released under the{" "}
          <a className="font-semibold text-slate-700 hover:text-blue-600" href="/LICENSE">
            MIT License
          </a>
          .
        </p>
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