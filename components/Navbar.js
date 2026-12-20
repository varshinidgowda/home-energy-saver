
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/add", label: "Add Appliance" },
  { href: "/report", label: "Usage Report" },
  { href: "/tips", label: "Saving Tips" },
  { href: "/challenges", label: "🌱 Eco Challenges" },
  { href: "/weather", label: "🌤️ Weather" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      setOpen(false);
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="bg-green-600 text-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 sm:px-6 py-3">

        <Link
          href="/"
          className="text-lg sm:text-xl font-bold"
          onClick={() => setOpen(false)}
        >
          ⚡ Home Energy Saver
        </Link>

        <button
          className="md:hidden rounded-md px-3 py-2 text-2xl hover:bg-green-700"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>

        {/* DESKTOP LINKS */}
        <ul className="hidden items-center gap-4 lg:gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-sm lg:text-base hover:underline"
              >
                {l.label}
              </Link>
            </li>
          ))}

          {!loading && (
            user ? (
              <>
                <li className="text-sm truncate max-w-32">
                  {user.email}
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="rounded-md bg-green-800 px-3 py-2 text-sm hover:bg-green-900"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link href="/login" className="hover:underline">
                    Login
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:underline">
                    Sign Up
                  </Link>
                </li>
              </>
            )
          )}
        </ul>
      </div>

      {/* MOBILE LINKS */}
      {open && (
        <ul className="flex flex-col gap-1 px-4 pb-4 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-3 text-sm hover:bg-green-700"
              >
                {l.label}
              </Link>
            </li>
          ))}

          {!loading && (
            user ? (
              <>
                <li className="px-3 py-2 text-sm">
                  {user.email}
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="w-full rounded-md px-3 py-3 text-left hover:bg-green-700"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-3 hover:bg-green-700"
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    href="/signup"
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-3 hover:bg-green-700"
                  >
                    Sign Up
                  </Link>
                </li>
              </>
            )
          )}
        </ul>
      )}
    </nav>
  );
}
