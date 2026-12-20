
"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const protectedRoutes = [
  "/",
  "/add",
  "/report",
  "/tips",
  "/challenges",
];

export default function AuthGuard({ children }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isProtected = protectedRoutes.some(
    (route) =>
      pathname === route || (route !== "/" && pathname.startsWith(route + "/"))
  );

  useEffect(() => {
    if (!loading && !user && isProtected) {
      router.replace("/login");
    }
  }, [user, loading, isProtected, router]);

  if (loading && isProtected) {
    return <p className="p-6 text-center">Checking login...</p>;
  }

  if (!user && isProtected) {
    return null;
  }

  return children;
}
