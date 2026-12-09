import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { auth } from "../lib/firebase";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

function Label({ children, htmlFor }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-slate-800">{children}</label>
  );
}

function TextInput({ className = "", ...props }) {
  return (
    <input
      {...props}
      className={[
        "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400",
        "transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100",
        className,
      ].join(" ")}
    />
  );
}

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // If already logged in, redirect
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) navigate("/dashboard", { replace: true });
    });
    return () => unsub();
  }, [navigate]);

  const onSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const cred = await createUserWithEmailAndPassword(auth, email, password);

      // Optional: set display name
      if (name.trim()) {
        await updateProfile(cred.user, { displayName: name.trim() });
      }

      // Debug (provider check)
      console.log("Signed up UID:", cred.user.uid);
      console.log("providerData:", cred.user.providerData); // should include providerId: "password"

      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error(err.code, err.message);
      setError(err.code === "auth/email-already-in-use"
        ? "An account already exists for this email."
        : "Unable to create your account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-145px)] bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_80px_-40px_rgba(15,23,42,0.35)]">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* LEFT */}
            <div className="p-7 sm:p-10 lg:p-14">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-700">Get started</p>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Create your account
              </h1>
              <p className="mt-2 text-slate-500">
                Create your free StudyFlow account.
              </p>

              <form onSubmit={onSubmit} className="mt-10 space-y-6">
                {error ? (
                  <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                    {error}
                  </div>
                ) : null}
                <div>
                  <Label htmlFor="signup-name">Full Name (optional)</Label>
                  <TextInput
                    id="signup-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    autoComplete="name"
                  />
                </div>

                <div>
                  <Label htmlFor="signup-email">Email</Label>
                  <TextInput
                    id="signup-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="signup-password">Password</Label>
                  <div className="relative">
                    <TextInput
                      id="signup-password"
                      type={show ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min 6 characters"
                      autoComplete="new-password"
                      required
                      className="pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShow((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      aria-label={show ? "Hide password" : "Show password"}
                      title={show ? "Hide password" : "Show password"}
                    >
                      {show ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="signup-confirm-password">Confirm Password</Label>
                  <TextInput
                    id="signup-confirm-password"
                    type={show ? "text" : "password"}
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="Re-enter password"
                    autoComplete="new-password"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
                >
                  {loading ? "Creating..." : "Create Account"}
                </button>

                <p className="text-center text-sm text-slate-600">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-sky-600 hover:underline"
                  >
                    Login
                  </Link>
                </p>
              </form>
            </div>

            {/* RIGHT */}
            <div className="relative hidden lg:block">
              <div className="relative flex h-full min-h-[620px] flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-700 p-10 text-white lg:p-12">
                <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border-[48px] border-white/10" />
                <div className="relative">
                  <div className="text-sm font-bold text-blue-200">A calmer way to study</div>
                  <h2 className="mt-6 max-w-md text-4xl font-black leading-tight tracking-tight">Give your goals a plan—and your plan some focus.</h2>
                </div>
                <div className="relative rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span>This week</span><span className="text-blue-200">StudyFlow</span>
                  </div>
                  <div className="mt-5 space-y-3">
                    {["Plan assignments", "Focus on one task", "Review your progress"].map((item, index) => (
                      <div key={item} className="flex items-center gap-3 text-sm text-blue-50">
                        <span className={`grid h-6 w-6 place-items-center rounded-full text-xs ${index === 0 ? "bg-blue-400 text-white" : "bg-white/15 text-blue-100"}`}>{index === 0 ? "✓" : index + 1}</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* end right */}
          </div>
        </div>
      </div>
    </main>
  );
}