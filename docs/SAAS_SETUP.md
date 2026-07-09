# Raahnama SaaS Platform — Setup Guide

## Overview

Raahnama has been upgraded from a marketing site into a production-ready travel booking platform with:

- **Authentication** (Supabase Auth) — signup, login, forgot/reset password, email verification
- **User Dashboard** — bookings, coupons, scratch cards, profile, notifications
- **Admin Panel** — analytics, booking management, CMS placeholders
- **Booking System** — with coupon validation and invoice numbers
- **Scratch & Win Rewards** — 6 reward tiers including special perks
- **Razorpay Payments** — order creation and signature verification
- **Contact Form** — with Google Maps embed
- **Premium Landing Page** — trust badges, partners, animated counters, glass navbar

---

## Files Created

### Database
| File | Purpose |
|------|---------|
| `supabase/migrations/001_initial_schema.sql` | Full PostgreSQL schema with RLS |

### Supabase
| File | Purpose |
|------|---------|
| `src/lib/supabase/client.ts` | Browser Supabase client |
| `src/lib/supabase/server.ts` | Server + service role clients |
| `src/lib/supabase/middleware.ts` | Session refresh + route protection |
| `src/middleware.ts` | Next.js middleware entry |

### Auth
| File | Purpose |
|------|---------|
| `src/lib/auth/actions.ts` | Server actions for auth |
| `src/lib/validations.ts` | Zod schemas |
| `src/app/auth/login/page.tsx` | Login page |
| `src/app/auth/signup/page.tsx` | Signup page |
| `src/app/auth/forgot-password/page.tsx` | Forgot password |
| `src/app/auth/reset-password/page.tsx` | Reset password |
| `src/app/auth/verify/page.tsx` | Email verification info |
| `src/app/auth/callback/route.ts` | OAuth/email callback |
| `src/components/auth/auth-form.tsx` | Reusable auth form |

### Dashboard
| File | Purpose |
|------|---------|
| `src/app/dashboard/layout.tsx` | Dashboard shell |
| `src/app/dashboard/page.tsx` | Overview |
| `src/app/dashboard/profile/page.tsx` | Edit profile |
| `src/app/dashboard/bookings/page.tsx` | Booking history |
| `src/app/dashboard/coupons/page.tsx` | Active coupons |
| `src/app/dashboard/scratch-cards/page.tsx` | Won scratch cards |
| `src/app/dashboard/wishlist/page.tsx` | Wishlist |
| `src/app/dashboard/destinations/page.tsx` | Saved destinations |
| `src/app/dashboard/notifications/page.tsx` | Notifications |
| `src/app/dashboard/settings/page.tsx` | Settings |
| `src/components/dashboard/sidebar.tsx` | Dashboard navigation |

### Admin
| File | Purpose |
|------|---------|
| `src/app/admin/layout.tsx` | Admin shell |
| `src/app/admin/page.tsx` | Admin dashboard with stats |
| `src/app/admin/*/page.tsx` | Management pages (14 sections) |
| `src/components/admin/sidebar.tsx` | Admin navigation |

### API
| File | Purpose |
|------|---------|
| `src/app/api/payments/route.ts` | Razorpay order + verification |
| `src/app/api/contact/route.ts` | Contact form submission |
| `src/lib/database/bookings.ts` | Unified booking/coupon/reward service |
| `src/lib/razorpay.ts` | Razorpay helpers |

### UI
| File | Purpose |
|------|---------|
| `src/components/ui/button.tsx` | Premium button |
| `src/components/ui/input.tsx` | Form inputs |
| `src/components/ui/card.tsx` | Cards + stat cards |
| `src/components/ui/animated-counter.tsx` | Animated stat counters |
| `src/components/trust-badges.tsx` | Trust section |
| `src/components/partners.tsx` | Partners section |
| `src/components/contact-section.tsx` | Contact form + map |

---

## Files Updated

| File | Changes |
|------|---------|
| `src/app/api/bookings/route.ts` | Uses unified database service |
| `src/app/api/coupons/route.ts` | Uses unified database service |
| `src/app/api/rewards/route.ts` | Uses unified database service |
| `src/lib/rewards.ts` | 6 reward tiers, invoice generator |
| `src/components/navbar.tsx` | Glass sticky nav, login/dashboard links |
| `src/components/stats-bar.tsx` | Animated counters |
| `src/app/page.tsx` | Trust badges, partners, contact section |
| `package.json` | New dependencies |
| `.env.example` | All required env vars |

---

## Database Tables

| Table | Purpose |
|-------|---------|
| `profiles` | User profiles with roles (user/admin) |
| `categories` | Tour categories |
| `destinations` | Travel destinations |
| `tours` | Tour packages |
| `bookings` | Trip bookings |
| `payments` | Razorpay transactions |
| `scratch_rewards` | Scratch card coupons |
| `wishlist` | Saved tours |
| `saved_destinations` | Saved destinations |
| `reviews` | Customer reviews |
| `testimonials` | CMS testimonials |
| `gallery` | CMS gallery |
| `faqs` | CMS FAQs |
| `blogs` | CMS blog posts |
| `contact_requests` | Contact form submissions |
| `notifications` | User notifications |
| `settings` | Website settings (key-value) |

---

## Environment Variables You Must Provide

### Required for Production

| Variable | Where to get it |
|----------|----------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API (keep secret!) |
| `RAZORPAY_KEY_ID` | Razorpay Dashboard → Settings → API Keys |
| `RAZORPAY_KEY_SECRET` | Razorpay Dashboard → Settings → API Keys |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Same as RAZORPAY_KEY_ID (public) |
| `NEXT_PUBLIC_SITE_URL` | Your production domain |

### Optional

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | SQLite for local fallback (Prisma) |
| `RESEND_API_KEY` | Transactional emails |

---

## How to Configure

### 1. Supabase Setup

```bash
# 1. Create project at https://supabase.com
# 2. Run the migration SQL in Supabase SQL Editor:
#    Copy contents of supabase/migrations/001_initial_schema.sql
# 3. Enable Email auth in Authentication → Providers
# 4. Set Site URL in Authentication → URL Configuration
# 5. Copy API keys to .env.local
```

### 2. Create Admin User

After signing up normally, promote to admin in Supabase SQL Editor:

```sql
UPDATE profiles SET role = 'admin' WHERE id = 'YOUR_USER_UUID';
```

### 3. Razorpay Setup

```bash
# 1. Create account at https://razorpay.com
# 2. Get test API keys from Dashboard
# 3. Add to .env.local
# 4. Enable Webhooks (optional) for payment.captured events
```

### 4. Local Development

```bash
cp .env.example .env.local
# Fill in Supabase keys (or leave empty for SQLite fallback)
npm install
npm run db:push   # SQLite local DB
npm run dev
```

---

## How to Deploy (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Add all environment variables from `.env.example`
4. Deploy
5. Run Supabase migration SQL if not done
6. Set `NEXT_PUBLIC_SITE_URL` to your Vercel domain

---

## How to Test

```bash
# Build
npm run build

# Lint
npm run lint

# Dev server
npm run dev
```

### Test Checklist

- [ ] Landing page loads at `/`
- [ ] Book a trip at `/book/triund`
- [ ] Scratch card appears on confirmation
- [ ] Sign up at `/auth/signup`
- [ ] Login at `/auth/login`
- [ ] Dashboard at `/dashboard`
- [ ] Admin panel at `/admin` (admin role required)
- [ ] Contact form submission
- [ ] Coupon auto-detection on rebooking

---

## Architecture Notes

- **Dual database**: Uses Supabase when configured, falls back to SQLite/Prisma locally
- **Auth**: Supabase SSR with middleware-protected routes
- **Payments**: Razorpay with HMAC signature verification
- **Rewards**: Generated after booking; 6 weighted tiers
- **Security**: Zod validation, RLS policies, service role for API writes

---

## What's Next (Recommended)

1. Seed tours from `site.content.ts` into Supabase `tours` table
2. Add Resend for booking confirmation emails
3. Implement full admin CRUD for tours/testimonials
4. Add Razorpay checkout script to booking form
5. Enable Supabase Storage for image uploads
