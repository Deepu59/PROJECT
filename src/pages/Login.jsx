import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithPopup, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [error, setError] = useState("");
  const [resetMessage, setResetMessage] = useState("");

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
    setResetMessage("");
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
    setResetMessage("");
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      navigate("/dashboard", { replace: true });
    } catch {
      setError("Google sign-in could not be completed.");
    } finally {
      setLoading(false);
    }
  }

  async function resetPassword() {
    setError("");
    setResetMessage("");

    if (!email.trim()) {
      setError("Enter your account email first.");
      return;
    }

    setResetLoading(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setResetMessage("If an account exists for that email, a password reset link has been sent.");
    } catch (err) {
      setError(err.code === "auth/invalid-email"
        ? "Enter a valid account email."
        : "Unable to send a password reset email. Please try again.");
    } finally {
      setResetLoading(false);
    }
  }

  const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

  return (
    <main className="min-h-[calc(100vh-145px)] bg-slate-50 px-5 py-10 sm:py-14 lg:px-8">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_80px_-40px_rgba(15,23,42,0.35)] lg:grid-cols-[1fr_0.9fr]">
        <section className="p-7 sm:p-10 lg:p-14">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-700">Welcome back</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Sign in to StudyFlow</h1>
          <p className="mt-2 text-slate-500">Continue planning your academic work.</p>

          {error ? <div role="alert" className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</div> : null}
          {resetMessage ? <div role="status" className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{resetMessage}</div> : null}

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-slate-800">Email</span>
              <input autoComplete="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputClass} required />
            </label>
            <label className="block">
              <span className="mb-2 flex items-center justify-between text-sm font-bold text-slate-800">
                <span>Password</span>
                <button type="button" onClick={resetPassword} disabled={resetLoading} className="text-xs font-bold text-blue-600 hover:text-blue-700 disabled:opacity-60">
                  {resetLoading ? "Sending..." : "Forgot password?"}
                </button>
              </span>
              <div className="relative">
                <input autoComplete="current-password" type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" className={`${inputClass} pr-16`} required />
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
            <span className="grid h-6 w-6 place-items-center rounded-full border border-slate-200 text-xs font-black text-blue-700">G</span>
            Continue with Google
          </button>

          <p className="mt-6 text-center text-sm text-slate-600">
            New to StudyFlow? <Link to="/signup" className="font-bold text-blue-600 hover:text-blue-700">Create an account</Link>
          </p>
        </section>

        <aside className="relative hidden min-h-[580px] overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 p-10 text-white lg:flex lg:items-end lg:p-12">
          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border-[52px] border-blue-300/10" />
          <div className="absolute right-10 top-12 w-64 rotate-3 rounded-2xl border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-100">TODAY&apos;S PLAN</span>
              <span className="rounded-full bg-emerald-300/15 px-2 py-1 text-[10px] font-bold text-emerald-200">On track</span>
            </div>
            <div className="mt-5 space-y-3">
              <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3"><span className="grid h-5 w-5 place-items-center rounded-full bg-blue-400 text-[10px]">✓</span><span className="h-2 flex-1 rounded-full bg-white/70" /></div>
              <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3"><span className="h-5 w-5 rounded-full border border-white/40" /><span className="h-2 w-3/4 rounded-full bg-white/40" /></div>
              <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3"><span className="h-5 w-5 rounded-full border border-white/40" /><span className="h-2 w-1/2 rounded-full bg-white/40" /></div>
            </div>
          </div>
          <div className="relative">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-200">Make room to focus</p>
            <h2 className="mt-4 max-w-md text-4xl font-black leading-tight tracking-tight">Your next step is easier when it has a place.</h2>
            <p className="mt-4 max-w-sm leading-7 text-blue-100/80">Plan your week, keep tasks in context, and build a study rhythm that works for you.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}