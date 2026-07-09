export const GUEST_EMAIL_KEY = "raahnama_guest_email";

export function getStoredGuestEmail(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(GUEST_EMAIL_KEY);
}

export function storeGuestEmail(email: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(GUEST_EMAIL_KEY, email.trim().toLowerCase());
}

export type CouponSummary = {
  id: string;
  couponCode: string;
  rewardLabel: string;
  discountType: "percent" | "flat";
  discountValue: number;
  expiryDate: string;
};

export type RewardResponse = {
  id: string;
  couponCode: string;
  rewardType: string;
  rewardLabel: string;
  discountType: "percent" | "flat";
  discountValue: number;
  expiryDate: string;
};

export type BookingResponse = {
  id: string;
  tripId: string;
  tripName: string;
  customerName: string;
  email: string;
  travelers: number;
  basePrice: number;
  discount: number;
  totalPrice: number;
  couponCode: string | null;
  createdAt: string;
};
