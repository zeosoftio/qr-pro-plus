// Subscription system types and utilities

export type SubscriptionPlan = "free" | "pro" | "enterprise";

export interface PlanFeatures {
  name: string;
  price: number;
  priceId?: string; // Stripe price ID
  features: string[];
  limits: {
    qrCodesPerMonth?: number;
    logoUpload?: boolean;
    customColors?: boolean;
    bulkGeneration?: boolean;
    apiAccess?: boolean;
    whiteLabel?: boolean;
  };
}

export const PLANS: Record<SubscriptionPlan, PlanFeatures> = {
  free: {
    name: "Ücretsiz",
    price: 0,
    features: [
      "Sınırsız QR kod oluşturma",
      "Temel özelleştirme",
      "PNG indirme",
      "Logo ekleme (sınırlı)",
    ],
    limits: {
      qrCodesPerMonth: Infinity,
      logoUpload: true,
      customColors: true,
      bulkGeneration: false,
      apiAccess: false,
      whiteLabel: false,
    },
  },
  pro: {
    name: "Pro",
    price: 99, // TL/ay
    features: [
      "Tüm ücretsiz özellikler",
      "Sınırsız logo yükleme",
      "Gelişmiş özelleştirme",
      "Toplu QR kod üretimi",
      "API erişimi",
      "Öncelikli destek",
    ],
    limits: {
      qrCodesPerMonth: Infinity,
      logoUpload: true,
      customColors: true,
      bulkGeneration: true,
      apiAccess: true,
      whiteLabel: false,
    },
  },
  enterprise: {
    name: "Enterprise",
    price: 499, // TL/ay
    features: [
      "Tüm Pro özellikler",
      "Beyaz etiket çözümü",
      "Özel entegrasyonlar",
      "Dedike destek",
      "SLA garantisi",
      "Özel özellikler",
    ],
    limits: {
      qrCodesPerMonth: Infinity,
      logoUpload: true,
      customColors: true,
      bulkGeneration: true,
      apiAccess: true,
      whiteLabel: true,
    },
  },
};

// Check if user has access to a feature
export function hasFeatureAccess(
  plan: SubscriptionPlan,
  feature: keyof PlanFeatures["limits"]
): boolean {
  return PLANS[plan].limits[feature] === true || PLANS[plan].limits[feature] !== undefined;
}

// Get current plan (mock - replace with actual auth system)
export function getCurrentPlan(): SubscriptionPlan {
  // TODO: Replace with actual user authentication
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("subscription_plan");
    if (stored && stored in PLANS) {
      return stored as SubscriptionPlan;
    }
  }
  return "free";
}
