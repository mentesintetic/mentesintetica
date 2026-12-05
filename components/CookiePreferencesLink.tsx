"use client";

import { openConsentPreferences } from "@/lib/analytics";

export function CookiePreferencesLink({ className = "hover:text-ice" }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentPreferences} className={className}>
      Preferências de cookies
    </button>
  );
}
