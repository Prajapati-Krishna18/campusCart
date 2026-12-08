"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  Lock,
  Mail,
  ShoppingCart,
  User,
} from "lucide-react";
import { isValidEmail } from "@/lib/validation";
import type { UserRole } from "@/types/user";

export default function SignupPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<UserRole>("buyer");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          password,
          confirmPassword,
          role,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create account");
      }

      setSuccess("Account created successfully! Redirecting...");
      router.push(data.user?.role === "seller" ? "/dashboard" : "/products");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to create account"
      );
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
              href="/login"
              className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-bold text-black transition hover:border-black"
            >
              Log In
            </Link>
          </div>
        </div>
      </header>

      {/* SIGNUP CARD */}
      <section className="mx-auto flex w-full max-w-[540px] flex-1 flex-col justify-center px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[3px] text-gray-400">
            JOIN CAMPUSCART
          </p>

          <h1 className="mt-3 text-3xl font-black tracking-tight">
            Create Account<span className="text-gray-400">.</span>
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Register as a buyer or seller to trade second-hand essentials on
            campus.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold">
                <User size={16} />
                Full Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                required
                maxLength={100}
                className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-black"
              />
            </div>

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
              <label className="mb-2 block text-sm font-bold">
                Account Role <span className="text-red-500">*</span>
              </label>

              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    { value: "buyer", label: "Buyer" },
                    { value: "seller", label: "Seller" },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setRole(option.value)}
                    className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                      role === option.value
                        ? "border-black bg-black text-white"
                        : "border-gray-200 text-gray-600 hover:border-black"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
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
                placeholder="At least 6 characters"
                required
                minLength={6}
                className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-black"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold">
                <Lock size={16} />
                Confirm Password <span className="text-red-500">*</span>
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                required
                minLength={6}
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
              {isSubmitting ? "Creating Account..." : "Create Account"}
              <ArrowRight size={17} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-black hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
