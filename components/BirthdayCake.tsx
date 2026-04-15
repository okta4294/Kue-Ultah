"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";

// Confetti particle component
function Confetti() {
  const colors = [
    "bg-pink-400", "bg-rose-400", "bg-yellow-300", "bg-purple-400",
    "bg-blue-300", "bg-green-300", "bg-orange-300", "bg-red-400",
  ];
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 2,
    size: 6 + Math.random() * 8,
    rotation: Math.random() * 360,
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[100]">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-sm ${p.color}`}
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 0.6,
            top: -20,
          }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{
            y: ["-20px", "110vh"],
            opacity: [1, 1, 0],
            rotate: [0, p.rotation + 720],
            x: [0, (Math.random() - 0.5) * 200],
          }}
          transition={{
            duration: p.duration,
            delay: 2.8 + p.delay,
            ease: "easeIn",
          }}
        />
      ))}
    </div>
  );
}

// Candle with flame
function Candle({ delay, x }: { delay: number; x: number }) {
  const dropAnimation = {
    initial: { y: -400, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { type: "spring" as const, stiffness: 100, damping: 12, delay },
  };

  return (
    <div className="flex flex-col items-center z-50" style={{ transform: `translateX(${x}px)` }}>
      {/* Flame glow */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.5 }}
        transition={{ delay: delay + 0.6, duration: 0.5 }}
        className="absolute w-8 h-8 bg-yellow-300/40 rounded-full blur-md -mt-3"
      />
      {/* Flame outer */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [1, 1.15, 0.95, 1.1, 1], opacity: 1 }}
        transition={{
          delay: delay + 0.6,
          duration: 0.5,
          scale: { delay: delay + 1.1, duration: 1.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="w-3.5 h-5 bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-200 rounded-full rounded-t-[70%] shadow-[0_0_12px_#fbbf24,0_0_24px_#f97316] mb-0.5"
      />
      {/* Candle body */}
      <motion.div
        {...dropAnimation}
        className="w-3 h-10 rounded-sm overflow-hidden relative"
      >
        {/* Striped candle */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-pink-100 to-white" />
        <div className="absolute inset-0" style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(236,72,153,0.4) 4px, rgba(236,72,153,0.4) 6px)",
        }} />
      </motion.div>
    </div>
  );
}

// Cream drip decoration
function CreamDrip({ left, height, delay }: { left: string; height: number; delay: number }) {
  return (
    <motion.div
      className="absolute bg-gradient-to-b from-pink-100 to-white rounded-b-full"
      style={{ left, width: "12px", top: "-4px" }}
      initial={{ height: 0, opacity: 0 }}
      animate={{ height, opacity: 1 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
    />
  );
}

// Star decoration
function StarDecoration({ left, top, delay }: { left: string; top: string; delay: number }) {
  return (
    <motion.div
      className="absolute text-yellow-300 text-xs"
      style={{ left, top }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: [0, 1.2, 1], opacity: 1 }}
      transition={{ delay, duration: 0.4 }}
    >
      ★
    </motion.div>
  );
}

export default function BirthdayCake() {
  const [key, setKey] = useState(0);
  const [showConfetti, setShowConfetti] = useState(true);

  const replayAnimation = () => {
    setShowConfetti(false);
    setKey((prev) => prev + 1);
    setTimeout(() => setShowConfetti(true), 50);
  };

  const dropAnimation = {
    initial: { y: -500, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { type: "spring" as const, stiffness: 100, damping: 12 },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-pink-100 relative overflow-hidden">

      {/* Background floating particles */}
      <div className="pointer-events-none absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`bg-${i}`}
            className="absolute rounded-full bg-pink-200/30"
            style={{
              width: 20 + i * 8,
              height: 20 + i * 8,
              left: `${8 + i * 8}%`,
              top: `${15 + (i % 4) * 20}%`,
            }}
            animate={{ y: [0, -15, 0], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
          />
        ))}
      </div>

      {/* Confetti */}
      {showConfetti && <div key={`confetti-${key}`}><Confetti /></div>}

      <div key={key} className="flex flex-col items-center relative">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3.0, duration: 0.6, type: "spring", stiffness: 150 }}
          className="mb-8 z-50 text-center"
        >
          <motion.h1
            className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 bg-clip-text text-transparent drop-shadow-sm"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            🎉 Cie Tambah Tua 🎉
          </motion.h1>
          <motion.p
            className="text-pink-400 mt-2 text-lg font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.4, duration: 0.5 }}
          >
            Semoga panjang umur & bahagia selalu ✨
          </motion.p>
        </motion.div>

        {/* Candles */}
        <div className="flex items-end gap-6 mb-0 z-50 relative" style={{ marginBottom: "-4px" }}>
          <Candle delay={2.2} x={0} />
          <Candle delay={2.0} x={0} />
          <Candle delay={2.4} x={0} />
        </div>

        {/* === CAKE LAYERS === */}

        {/* Top Layer */}
        <motion.div
          {...dropAnimation}
          transition={{ ...dropAnimation.transition, delay: 1.4 }}
          className="relative z-30"
        >
          <div className="w-40 h-20 bg-gradient-to-b from-pink-300 to-pink-400 rounded-xl shadow-lg relative overflow-visible">
            {/* Top frosting */}
            <div className="absolute top-0 left-0 right-0 h-5 bg-gradient-to-b from-pink-200 to-pink-300 rounded-t-xl" />
            {/* Cream drips */}
            <CreamDrip left="15%" height={14} delay={2.6} />
            <CreamDrip left="35%" height={20} delay={2.7} />
            <CreamDrip left="60%" height={12} delay={2.8} />
            <CreamDrip left="80%" height={18} delay={2.9} />
            {/* Dot decorations */}
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-3">
              {["bg-yellow-300", "bg-red-300", "bg-yellow-300", "bg-red-300", "bg-yellow-300"].map((color, i) => (
                <motion.div
                  key={i}
                  className={`w-2 h-2 rounded-full ${color}`}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 2.6 + i * 0.1 }}
                />
              ))}
            </div>
            {/* Star decorations */}
            <StarDecoration left="5%" top="30%" delay={2.8} />
            <StarDecoration left="85%" top="35%" delay={2.9} />
          </div>
        </motion.div>

        {/* Middle Layer */}
        <motion.div
          {...dropAnimation}
          transition={{ ...dropAnimation.transition, delay: 0.8 }}
          className="relative z-20 -mt-1"
        >
          <div className="w-56 h-22 bg-gradient-to-b from-rose-400 to-rose-500 rounded-xl shadow-lg relative">
            {/* Top frosting */}
            <div className="absolute top-0 left-0 right-0 h-5 bg-gradient-to-b from-rose-300 to-rose-400 rounded-t-xl" />
            {/* Cream drips */}
            <CreamDrip left="10%" height={16} delay={2.0} />
            <CreamDrip left="25%" height={22} delay={2.1} />
            <CreamDrip left="45%" height={14} delay={2.2} />
            <CreamDrip left="65%" height={20} delay={2.3} />
            <CreamDrip left="85%" height={16} delay={2.4} />
            {/* Zigzag cream line */}
            <div className="absolute bottom-4 left-3 right-3 flex justify-center gap-1.5">
              {Array.from({ length: 9 }, (_, i) => (
                <motion.div
                  key={i}
                  className="w-3 h-3 bg-pink-200/70 rounded-full"
                  style={{ marginTop: i % 2 === 0 ? 0 : 6 }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 2.2 + i * 0.05 }}
                />
              ))}
            </div>
            <StarDecoration left="3%" top="25%" delay={2.3} />
            <StarDecoration left="90%" top="30%" delay={2.4} />
          </div>
        </motion.div>

        {/* Bottom Layer */}
        <motion.div
          {...dropAnimation}
          transition={{ ...dropAnimation.transition, delay: 0.2 }}
          className="relative z-10 -mt-1"
        >
          <div className="w-80 h-24 bg-gradient-to-b from-pink-500 to-pink-600 rounded-xl shadow-lg relative">
            {/* Top frosting */}
            <div className="absolute top-0 left-0 right-0 h-5 bg-gradient-to-b from-pink-400 to-pink-500 rounded-t-xl" />
            {/* Cream drips */}
            <CreamDrip left="8%" height={18} delay={1.4} />
            <CreamDrip left="20%" height={24} delay={1.5} />
            <CreamDrip left="35%" height={14} delay={1.6} />
            <CreamDrip left="50%" height={20} delay={1.7} />
            <CreamDrip left="65%" height={16} delay={1.8} />
            <CreamDrip left="80%" height={22} delay={1.9} />
            <CreamDrip left="92%" height={14} delay={2.0} />
            {/* Cherry decorations */}
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-5">
              {Array.from({ length: 6 }, (_, i) => (
                <motion.div
                  key={i}
                  className="w-3 h-3 rounded-full bg-red-400 shadow-sm border border-red-500"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1.8 + i * 0.1, type: "spring", stiffness: 300 }}
                />
              ))}
            </div>
            <StarDecoration left="2%" top="25%" delay={1.7} />
            <StarDecoration left="93%" top="20%" delay={1.8} />
            <StarDecoration left="48%" top="50%" delay={1.9} />
          </div>
        </motion.div>

        {/* Plate */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.5 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8 }}
          className="z-0 -mt-3 relative"
        >
          <div className="w-96 h-6 bg-gradient-to-b from-gray-200 to-gray-300 rounded-full shadow-xl border-b-4 border-gray-400" />
          {/* Plate shine */}
          <div className="absolute top-1 left-12 right-12 h-1.5 bg-white/30 rounded-full" />
        </motion.div>

        {/* Table shadow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="w-[500px] h-4 bg-black rounded-full blur-md -mt-1"
        />
      </div>

      {/* Buttons */}
      <motion.div
        className="flex flex-col sm:flex-row gap-4 mt-12 z-50"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.2, duration: 0.6 }}
      >
        <button
          id="btn-replay"
          onClick={replayAnimation}
          className="cursor-pointer px-8 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-bold shadow-lg shadow-pink-300/40 hover:shadow-xl hover:shadow-pink-400/50 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          🔄 Ulangi Animasi
        </button>

        <Link href="/">
          <motion.button
            id="btn-kembali"
            className="cursor-pointer px-8 py-3 bg-white/80 backdrop-blur-sm text-pink-600 rounded-full font-bold shadow-lg border-2 border-pink-200 hover:bg-pink-50 hover:border-pink-300 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ← Kembali
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}