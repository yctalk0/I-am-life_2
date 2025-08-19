
"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) {
      return; // Wait for the authentication state to be determined
    }

    if (!user) {
      // If not logged in, redirect to login page
      router.push("/login");
    } else if (pathname === "/login" || pathname === "/welcome") {
      // If logged in and on a public page, redirect to home
      router.push("/");
    }
  }, [user, loading, router, pathname]);

  // While loading, you can show a loader or nothing
  if (loading) {
    return (
        <div className="h-screen w-screen flex items-center justify-center bg-slate-800 text-white">
            <div>Loading...</div>
        </div>
    );
  }

  // If there's a user and we are on a protected route, render the children
  if (user) {
    return <>{children}</>;
  }

  // If there's no user, we are likely redirecting, so return null
  return null;
}
