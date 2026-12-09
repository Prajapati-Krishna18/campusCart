"use client";

import Link from "next/link";
import { LogOut, User } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface NavbarAuthProps {
  variant?: "desktop" | "mobile";
  onAction?: () => void;
}

export default function NavbarAuth({
  variant = "desktop",
  onAction,
}: NavbarAuthProps) {
  const { user, loadingAuth, logout } = useAuth();

  if (loadingAuth) {
    return null;
  }

  if (variant === "mobile") {
    if (!user) {
      return (
        <div className="mt-4 flex flex-col gap-2">
          <Link
            href="/login"
            onClick={onAction}
            className="rounded-xl border border-gray-200 py-3 text-center text-sm font-bold text-black hover:border-black"
          >
            Login
          </Link>
          <Link
            href="/signup"
            onClick={onAction}
            className="rounded-xl bg-black py-3 text-center text-sm font-bold text-white hover:bg-gray-800"
          >
            Sign Up
          </Link>
        </div>
      );
    }

    return (
      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-gray-50 px-4 py-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{user.fullName}</p>
          <p className="text-[11px] capitalize text-gray-500">{user.role}</p>
        </div>

        <button
          type="button"
          onClick={async () => {
            onAction?.();
            await logout();
          }}
          className="flex shrink-0 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-bold text-black hover:border-black"
        >
          <LogOut size={14} />
          Logout
        </button>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="hidden items-center gap-3 md:flex">
        <Link
          href="/login"
          className="rounded-full border border-gray-200 px-4 py-2.5 text-sm font-semibold text-black transition hover:border-black"
        >
          Login
        </Link>
        <Link
          href="/signup"
          className="rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white transition hover:bg-gray-800"
        >
          Sign Up
        </Link>
      </div>
    );
  }

  return (
    <div className="hidden items-center gap-3 md:flex">
      <div className="flex items-center gap-2 rounded-full bg-gray-100 px-3.5 py-2 text-xs font-bold text-black">
        <User size={15} />
        <span className="max-w-[120px] truncate">{user.fullName}</span>
        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] capitalize text-gray-600">
          {user.role}
        </span>
      </div>

      <button
        type="button"
        onClick={logout}
        className="flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-xs font-bold text-black transition hover:border-black"
      >
        <LogOut size={14} />
        Logout
      </button>
    </div>
  );
}
