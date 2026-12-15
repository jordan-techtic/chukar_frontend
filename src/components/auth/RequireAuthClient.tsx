"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { isSessionValidated, restoreAuthFromStorage, validateSession } from "@/lib/auth";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export function RequireAuthClient({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [status, setStatus] = useState<AuthStatus>("loading");

  useEffect(() => {
    restoreAuthFromStorage();
    let cancelled = false;
    void validateSession().then((ok) => {
      if (cancelled) return;
      if (ok || isSessionValidated()) {
        setStatus("authenticated");
      } else {
        setStatus("unauthenticated");
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  if (status !== "authenticated") {
    return (
      <div
        className="flex min-h-[40vh] items-center justify-center font-onest text-body-sm-14 text-color-11"
        role="status"
        aria-live="polite"
      >
        Checking session…
      </div>
    );
  }

  return <>{children}</>;
}
