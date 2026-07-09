"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

type AuthModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function AuthModal({
  open,
  onClose,
}: AuthModalProps) {
  const router = useRouter();

const handleLogin = () => {
  onClose();
  router.push("/login");
};

const handleSignup = () => {
  onClose();
  router.push("/signup");
};
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.35 }}
            className="fixed left-1/2 top-1/2 z-50 w-[94%] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-[32px] border border-white/20 bg-white/10 p-10 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
          >
            <button
              onClick={onClose}
              className="absolute right-5 top-5 text-xl text-white hover:text-red-400"
            >
              ✕
            </button>

            <div className="text-center">
                
             <div className="mb-6 flex justify-center">
            <Image
            src="/photos/profile.jpg"
            alt="Raahnamatrips Logo"
            width={110}
            height={110}
            className="rounded-full shadow-xl"
               />
            </div>

              <h2 className="text-3xl font-bold text-white">
                Welcome to
              </h2>

              <h1 className="mt-2 text-4xl font-extrabold text-green-400">
                Raahnamatrips
              </h1>

              <p className="mt-4 text-gray-200">
                Khwaboon Se Manzil Tak
              </p>

              <div className="mt-8 space-y-4">
               <button
  onClick={handleLogin}
  className="w-full rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 py-4 font-bold text-white shadow-xl transition hover:scale-[1.02]"
>
  Login
</button>

           <button
  onClick={handleSignup}
  className="w-full rounded-2xl border border-white/30 bg-white/10 py-4 font-semibold text-white transition hover:bg-white hover:text-black"
>
  Create Account
</button>
              </div>

              <button
                onClick={onClose}
                className="mt-6 text-sm text-gray-300 hover:text-white"
              >
                Continue Exploring →
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
