"use client";

import { useEffect, useState } from "react";
import AuthModal from "./auth-modal";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const alreadyClosed = sessionStorage.getItem("auth-popup");

    if (!alreadyClosed) {
      setTimeout(() => {
        setOpen(true);
      }, 700);
    }
  }, []);

  const closeModal = () => {
    sessionStorage.setItem("auth-popup", "true");
    setOpen(false);
  };

  return (
    <>
      <AuthModal open={open} onClose={closeModal} />
      {children}
    </>
  );
}