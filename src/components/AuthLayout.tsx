"use client";

import { usePathname } from "next/navigation";
import ProtectedRoute from "./ProtectedRoute";

const noAuthRequired = ["/login", "/welcome", "/login/email", "/login/phone"];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      {noAuthRequired.includes(pathname) ? (
        children
      ) : (
        <ProtectedRoute>
          {children}
        </ProtectedRoute>
      )}
    </>
  );
}
