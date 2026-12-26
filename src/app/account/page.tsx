"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

type AccountMode = "login" | "create" | "forgot" | "reset";

export default function AccountPage() {
  const [mode, setMode] = useState<AccountMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionEmail, setSessionEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (sessionError) setError(sessionError.message);
      setSessionEmail(data.session?.user.email ?? "");
    });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setSessionEmail(session?.user.email ?? "");
      if (event === "PASSWORD_RECOVERY" || new URLSearchParams(window.location.search).get("mode") === "reset") {
        setMode("reset");
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!supabase) {
      setError("Account services are not configured for this site. Please contact support.");
      return;
    }
    if (mode !== "forgot" && password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "forgot") {
        const { error: authError } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/account?mode=reset`,
        });
        if (authError) setError(authError.message);
        else setMessage("If an account exists for that email, a password reset link is on its way.");
      } else if (mode === "reset") {
        if (password !== confirmPassword) {
          setError("Passwords do not match.");
          return;
        }
        const { error: authError } = await supabase.auth.updateUser({ password });
        if (authError) setError(authError.message);
        else {
          setMessage("Your password has been updated.");
          setPassword("");
          setConfirmPassword("");
          setMode("login");
        }
      } else if (mode === "create") {
        const { error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName, phone } },
        });
        if (authError) setError(authError.message);
        else setMessage("Account created. Check your email if confirmation is enabled, then sign in.");
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) setError(authError.message);
        else setMessage("Welcome back. You are now signed in.");
      }
    } catch (authError) {
      setError(authError instanceof Error ? authError.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function signOut() {
    if (!supabase) return;
    try {
      const { error: authError } = await supabase.auth.signOut();
      if (authError) setError(authError.message);
      else setMessage("Signed out successfully.");
    } catch (authError) {
      setError(authError instanceof Error ? authError.message : "Something went wrong. Please try again.");
    }
  }

  if (sessionEmail && mode !== "reset") {
    return (
      <div className="mx-auto min-h-[600px] max-w-4xl px-5 py-20">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#9a8050]">Lavante account</p>
        <h1 className="mt-3 text-4xl font-semibold">Welcome back.</h1>
        <p className="mt-3 text-sm text-black/55">Signed in as {sessionEmail}</p>
        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        {message && <p className="mt-4 text-sm text-green-700">{message}</p>}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="border border-black/10 p-5">
            <b>Order history</b>
            <p className="mt-2 text-sm text-black/50">Your recent orders</p>
          </div>
          <Link href="/wishlist" className="border border-black/10 p-5">
            <b>Wishlist</b>
            <p className="mt-2 text-sm text-black/50">View saved products</p>
          </Link>
          <div className="border border-black/10 p-5">
            <b>Addresses</b>
            <p className="mt-2 text-sm text-black/50">Delivery details</p>
          </div>
        </div>
        <button onClick={signOut} className="mt-8 h-12 border border-black/15 px-6 text-xs font-bold uppercase tracking-wider">
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto grid min-h-[600px] max-w-4xl items-center gap-10 px-5 py-14 lg:grid-cols-2">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#9a8050]">Lavante account</p>
        <h1 className="mt-3 text-4xl font-semibold">
          {mode === "login" ? "Welcome back." : mode === "create" ? "Create your account." : mode === "forgot" ? "Reset your password." : "Choose a new password."}
        </h1>
        <p className="mt-3 text-sm text-black/55">
          {mode === "reset" ? "Choose a new password for your Lavante account." : "Sign in to view orders, wishlist and saved addresses."}
        </p>
      </div>
      <form onSubmit={submit} className="border border-black/10 p-6">
        <h2 className="text-xl font-semibold">
          {mode === "login" ? "Sign in" : mode === "create" ? "Create account" : mode === "forgot" ? "Forgot password" : "Set a new password"}
        </h2>
        {mode === "create" && (
          <>
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full name"
              className="mt-5 h-12 w-full border border-black/15 px-4"
            />
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
              placeholder="Phone number"
              className="mt-3 h-12 w-full border border-black/15 px-4"
            />
          </>
        )}
        {mode !== "reset" && (
          <input
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            autoComplete="email"
            placeholder="Email address"
            className="mt-5 h-12 w-full border border-black/15 px-4"
          />
        )}
        {mode !== "forgot" && (
          <div className="relative">
            <input
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={showPassword ? "text" : "password"}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              placeholder={mode === "reset" ? "New password" : "Password"}
              minLength={6}
              className="mt-3 h-12 w-full border border-black/15 px-4 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              className="absolute right-0 top-3 flex h-12 w-12 items-center justify-center text-black/55"
              aria-label={showPassword ? "Hide password" : "Show password"}
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>
        )}
        {mode === "reset" && (
          <input
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            type="password"
            autoComplete="new-password"
            placeholder="Confirm new password"
            minLength={6}
            className="mt-3 h-12 w-full border border-black/15 px-4"
          />
        )}
        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        {message && <p className="mt-4 text-sm text-green-700">{message}</p>}
        <button
          disabled={loading}
          className="mt-5 h-12 w-full bg-[#171717] text-xs font-bold uppercase tracking-wider text-white disabled:opacity-60"
        >
          {loading ? "Please wait…" : mode === "login" ? "Sign in" : mode === "create" ? "Create account" : mode === "forgot" ? "Send reset link" : "Update password"}
        </button>
        {mode === "login" && (
          <button
            type="button"
            onClick={() => {
              setMode("forgot");
              setError("");
              setMessage("");
            }}
            className="mt-4 w-full text-sm underline"
          >
            Forgot password?
          </button>
        )}
        {mode !== "reset" && (
          <button
            type="button"
            onClick={() => {
              setMode(mode === "create" ? "login" : "create");
              setShowPassword(false);
              setError("");
              setMessage("");
            }}
            className="mt-3 h-12 w-full border border-black/15 text-xs font-bold uppercase tracking-wider"
          >
            {mode === "create" ? "Already have an account? Sign in" : "Create account"}
          </button>
        )}
        {(mode === "forgot" || mode === "reset") && (
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setPassword("");
              setConfirmPassword("");
              setError("");
              setMessage("");
            }}
            className="mt-3 h-12 w-full border border-black/15 text-xs font-bold uppercase tracking-wider"
          >
            Back to sign in
          </button>
        )}
      </form>
    </div>
  );
}
