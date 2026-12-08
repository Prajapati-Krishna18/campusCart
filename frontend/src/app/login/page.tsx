"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import {
  ArrowRight,
  Lock,
  Mail,
  ShoppingCart,
} from "lucide-react";
import { isValidEmail } from "@/lib/validation";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to log in");
      }

      setSuccess("Logged in successfully! Redirecting...");

      const safeRedirect =
        redirectParam && redirectParam.startsWith("/")
          ? redirectParam
          : data.user?.role === "seller"
            ? "/dashboard"
            : "/products";

      router.push(safeRedirect);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to log in");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#fafafa] text-black">
      {/* NAVBAR */}
      <header className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex h-[70px] max-w-[1400px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-8 lg:px-12">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
              <ShoppingCart size={20} />
            </div>
            <span className="text-lg font-black sm:text-xl">CampusCart.</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/products"
              className="text-sm font-medium text-gray-500 hover:text-black"
            >
              Explore
            </Link>
            <Link
              href="/signup"
              className="rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white transition hover:bg-gray-800"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* LOGIN CARD */}
      <section className="mx-auto flex w-full max-w-[500px] flex-1 flex-col justify-center px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[3px] text-gray-400">
            WELCOME BACK
          </p>

          <h1 className="mt-3 text-3xl font-black tracking-tight">
            Log In<span className="text-gray-400">.</span>
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Sign in to your CampusCart account to manage listings, favorites,
            and enquiries.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold">
                <Mail size={16} />
                Email Address <span className="text-red-500">*</span>
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-black"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold">
                <Lock size={16} />
                Password <span className="text-red-500">*</span>
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-black"
              />
            </div>

            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-black px-6 py-4 text-sm font-bold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {isSubmitting ? "Signing In..." : "Log In"}
              <ArrowRight size={17} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-bold text-black hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#fafafa]">
          <p className="text-sm font-semibold text-gray-500">Loading...</p>
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
