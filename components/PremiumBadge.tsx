"use client";

import { getCurrentPlan } from "@/lib/subscription";

export function PremiumBadge() {
  const plan = getCurrentPlan();
  
  if (plan === "free") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1 text-xs font-medium text-white shadow-lg shadow-amber-500/25">
        <svg
          className="h-3 w-3"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 01.154 1.699l-3.5 2.5a1 1 0 01-1.308-.154l-2.5-2.5a1 1 0 01.154-1.699L13.854 7.2 12.033 3.256A1 1 0 0112 2z"
            clipRule="evenodd"
          />
        </svg>
        Premium
      </span>
    );
  }
  
  return null;
}

export function PlanBadge({ plan }: { plan: "free" | "pro" | "enterprise" }) {
  const colors = {
    free: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
    pro: "bg-gradient-to-r from-blue-500 to-cyan-500 text-white",
    enterprise: "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[plan]}`}
    >
      {plan === "free" ? "Ücretsiz" : plan === "pro" ? "Pro" : "Enterprise"}
    </span>
  );
}
