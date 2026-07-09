"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { RewardResponse } from "@/lib/booking-client";
import { cn } from "@/lib/utils";

type ScratchCardProps = {
  reward: RewardResponse;
  onRevealed?: () => void;
};

const SCRATCH_THRESHOLD = 0.45;
const BRUSH_RADIUS = 28;

export function ScratchCard({ reward, onRevealed }: ScratchCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [scratching, setScratching] = useState(false);
  const isDrawing = useRef(false);
  const hasRevealed = useRef(false);

  const drawOverlay = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#c0c0c0");
    gradient.addColorStop(0.35, "#e8e8e8");
    gradient.addColorStop(0.5, "#ffffff");
    gradient.addColorStop(0.65, "#d4d4d4");
    gradient.addColorStop(1, "#a8a8a8");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(26, 51, 41, 0.08)";
    for (let i = 0; i < 80; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const r = Math.random() * 2 + 0.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#1a3329";
    ctx.font = "600 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Scratch to reveal your reward", width / 2, height / 2 - 8);
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillStyle = "rgba(26, 51, 41, 0.6)";
    ctx.fillText("Use your finger or mouse", width / 2, height / 2 + 14);
  }, []);

  const checkReveal = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || hasRevealed.current) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparent = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] === 0) transparent++;
    }

    const ratio = transparent / (canvas.width * canvas.height);
    if (ratio >= SCRATCH_THRESHOLD) {
      hasRevealed.current = true;
      setRevealed(true);
      onRevealed?.();
    }
  }, [onRevealed]);

  const scratch = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container || hasRevealed.current) return;

      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const x = (clientX - rect.left) * scaleX;
      const y = (clientY - rect.top) * scaleY;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, BRUSH_RADIUS * scaleX, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";

      checkReveal();
    },
    [checkReveal]
  );

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      drawOverlay(ctx, width, height);
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [drawOverlay]);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDrawing.current = true;
    setScratching(true);
    canvasRef.current?.setPointerCapture(e.pointerId);
    scratch(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDrawing.current) return;
    scratch(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDrawing.current = false;
    setScratching(false);
    canvasRef.current?.releasePointerCapture(e.pointerId);
  };

  const tierColors: Record<string, string> = {
    bronze: "from-amber-700/20 to-amber-900/10",
    silver: "from-slate-300/30 to-slate-500/10",
    gold: "from-yellow-400/25 to-amber-500/15",
    platinum: "from-purple-300/25 to-indigo-400/15",
    jackpot: "from-amber/30 to-forest/20",
  };

  const expiryFormatted = new Date(reward.expiryDate).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mx-auto w-full max-w-md"
    >
      <div className="mb-4 text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-pine">Scratch & Win</p>
        <h2 className="font-display mt-2 text-3xl text-forest">Your reward awaits</h2>
        <p className="mt-2 text-sm text-slate/65">
          Thank you for booking! Scratch the card below to reveal your exclusive coupon.
        </p>
      </div>

      <div
        ref={containerRef}
        className={cn(
          "relative aspect-[4/3] overflow-hidden rounded-3xl border-2 border-sand shadow-xl",
          "bg-gradient-to-br",
          tierColors[reward.rewardType] ?? tierColors.bronze
        )}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div className="rounded-full bg-forest/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-widest text-forest">
            {reward.rewardType}
          </div>
          <p className="font-display mt-4 text-3xl text-forest md:text-4xl">{reward.rewardLabel}</p>
          <div className="mt-6 rounded-2xl border border-dashed border-forest/30 bg-white/60 px-6 py-3 backdrop-blur-sm">
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate/50">Coupon code</p>
            <p className="font-display mt-1 text-2xl tracking-wider text-forest">{reward.couponCode}</p>
          </div>
          <p className="mt-4 text-xs text-slate/55">Valid until {expiryFormatted}</p>
        </div>

        <canvas
          ref={canvasRef}
          className={cn(
            "absolute inset-0 touch-none cursor-crosshair",
            revealed && "pointer-events-none opacity-0 transition-opacity duration-700"
          )}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        />

        {scratching && !revealed && (
          <div className="pointer-events-none absolute inset-x-0 bottom-4 text-center">
            <span className="rounded-full bg-forest/80 px-3 py-1 text-[11px] text-cream">
              Keep scratching…
            </span>
          </div>
        )}
      </div>

      {revealed && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 rounded-2xl border border-pine/20 bg-pine/5 p-5 text-center"
        >
          <p className="text-sm text-forest">
            Your coupon <strong>{reward.couponCode}</strong> has been saved. Apply it automatically
            on your next booking with the same email.
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
