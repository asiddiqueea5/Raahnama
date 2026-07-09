export type RewardTier = {
  rewardType: string;
  rewardLabel: string;
  discountType: "percent" | "flat" | "special";
  discountValue: number;
  specialReward?: string;
  weight: number;
};

export const REWARD_TIERS: RewardTier[] = [
  {
    rewardType: "bronze",
    rewardLabel: "5% OFF your next trip",
    discountType: "percent",
    discountValue: 5,
    weight: 30,
  },
  {
    rewardType: "silver",
    rewardLabel: "10% OFF your next trip",
    discountType: "percent",
    discountValue: 10,
    weight: 25,
  },
  {
    rewardType: "gold",
    rewardLabel: "₹500 OFF your next trip",
    discountType: "flat",
    discountValue: 500,
    weight: 15,
  },
  {
    rewardType: "platinum",
    rewardLabel: "₹1000 OFF your next trip",
    discountType: "flat",
    discountValue: 1000,
    weight: 8,
  },
  {
    rewardType: "hotel",
    rewardLabel: "Free Hotel Upgrade",
    discountType: "special",
    discountValue: 0,
    specialReward: "Free Hotel Upgrade on your next booking",
    weight: 12,
  },
  {
    rewardType: "pickup",
    rewardLabel: "Free Airport Pickup",
    discountType: "special",
    discountValue: 0,
    specialReward: "Complimentary airport pickup on your next trip",
    weight: 10,
  },
];

export function pickRewardTier(): RewardTier {
  const totalWeight = REWARD_TIERS.reduce((sum, tier) => sum + tier.weight, 0);
  let roll = Math.random() * totalWeight;

  for (const tier of REWARD_TIERS) {
    roll -= tier.weight;
    if (roll <= 0) return tier;
  }

  return REWARD_TIERS[0];
}

export function generateCouponCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "RAAH-";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function getRewardExpiryDate(days = 30): Date {
  const expiry = new Date();
  expiry.setDate(expiry.getDate() + days);
  expiry.setHours(23, 59, 59, 999);
  return expiry;
}

export function calculateDiscount(
  baseTotal: number,
  discountType: "percent" | "flat" | "special",
  discountValue: number
): number {
  if (discountType === "special") return 0;
  if (discountType === "percent") {
    return Math.round((baseTotal * discountValue) / 100);
  }
  return Math.min(discountValue, baseTotal);
}

export function isCouponValid(expiryDate: Date | string, used: boolean): boolean {
  const expiry = typeof expiryDate === "string" ? new Date(expiryDate) : expiryDate;
  return !used && expiry.getTime() > Date.now();
}

export function generateInvoiceNumber(): string {
  const date = new Date();
  const y = date.getFullYear().toString().slice(-2);
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const rand = Math.floor(Math.random() * 100000)
    .toString()
    .padStart(5, "0");
  return `INV-${y}${m}-${rand}`;
}
