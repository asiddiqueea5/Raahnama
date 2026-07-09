export type UserRole = "user" | "admin";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "rejected";

export type PaymentStatus = "unpaid" | "paid" | "refunded" | "failed";

export type Profile = {
  id: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
};

export type Tour = {
  id: string;
  slug: string;
  name: string;
  location: string;
  duration: string;
  difficulty: "Easy" | "Moderate" | "Challenging";
  price_from: number;
  image_url: string | null;
  highlights: string[];
  description: string | null;
  category_id: string | null;
  destination_id: string | null;
  active: boolean;
  featured: boolean;
};

export type Booking = {
  id: string;
  user_id: string | null;
  tour_id: string | null;
  tour_slug: string;
  tour_name: string;
  customer_name: string;
  email: string;
  phone: string;
  travel_date: string;
  travelers: number;
  base_price: number;
  discount: number;
  total_price: number;
  coupon_code: string | null;
  status: BookingStatus;
  payment_status: PaymentStatus;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  invoice_number: string | null;
  created_at: string;
};

export type ScratchReward = {
  id: string;
  user_id: string | null;
  booking_id: string;
  email: string;
  coupon_code: string;
  reward_type: string;
  reward_label: string;
  discount_type: "percent" | "flat" | "special";
  discount_value: number;
  special_reward: string | null;
  expiry_date: string;
  used: boolean;
  used_at: string | null;
  used_on_booking_id: string | null;
  created_at: string;
};

export type Payment = {
  id: string;
  booking_id: string;
  user_id: string | null;
  amount: number;
  currency: string;
  status: string;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  created_at: string;
};

export type Notification = {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  link: string | null;
  created_at: string;
};

export type DashboardStats = {
  totalBookings: number;
  upcomingTrips: number;
  pastTrips: number;
  activeCoupons: number;
  scratchCards: number;
  unreadNotifications: number;
};

export type AdminStats = {
  totalUsers: number;
  totalBookings: number;
  pendingBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  totalRevenue: number;
  couponsGenerated: number;
  scratchCardsIssued: number;
};
