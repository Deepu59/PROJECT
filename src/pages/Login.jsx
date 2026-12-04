import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) navigate("/dashboard", { replace: true });
    });
    return () => unsub();
  }, [navigate]);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.code === "auth/invalid-credential"
        ? "The email or password is incorrect."
        : "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function signInWithGoogle() {
    setLoading(true);
    setError("");
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      navigate("/dashboard", { replace: true });
    } catch {
      setError("Google sign-in could not be completed.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <main className="min-h-[calc(100vh-145px)] bg-slate-50 px-5 py-10 lg:px-8">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_24px_60px_-40px_rgba(15,23,42,0.45)] lg:grid-cols-2">
        <section className="p-7 sm:p-10 lg:p-12">
          <p className="text-sm font-bold text-blue-600">Welcome back</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Sign in to StudyFlow</h1>
          <p className="mt-2 text-slate-500">Continue planning your academic work.</p>

          {error ? <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</div> : null}

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-800">Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputClass} required />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-800">Password</span>
              <div className="relative">
                <input type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" className={`${inputClass} pr-16`} required />
                <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 hover:text-slate-900">
                  {show ? "Hide" : "Show"}
                </button>
              </div>
            </label>
            <button type="submit" disabled={loading} className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-60">
              {loading ? "Please wait..." : "Continue"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200" />
            <div className="text-xs font-semibold text-slate-400">OR</div>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <button type="button" onClick={signInWithGoogle} disabled={loading} className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-50">
            <span className="text-base font-black text-blue-600">G</span>
            Continue with Google
          </button>

          <p className="mt-6 text-center text-sm text-slate-600">
            New to StudyFlow? <Link to="/signup" className="font-bold text-blue-600 hover:text-blue-700">Create an account</Link>
          </p>
        </section>

        <aside className="relative hidden min-h-[560px] overflow-hidden bg-slate-950 p-12 text-white lg:block">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[48px] border-blue-500/20" />
          <div className="absolute bottom-16 left-12 right-12">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-300">Your plan, in one place</p>
            <h2 className="mt-4 max-w-md text-4xl font-black leading-tight tracking-tight">Turn a busy week into a clear schedule.</h2>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <div className="h-2 w-20 rounded-full bg-blue-400" />
              <div className="mt-4 h-3 w-full rounded-full bg-white/10" />
              <div className="mt-3 h-3 w-4/5 rounded-full bg-white/10" />
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}