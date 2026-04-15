"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function BirthdayCake() {
  const [key, setKey] = useState(0);

  const replayAnimation = () => {
    setKey((prev) => prev + 1);
  };

  const dropAnimation = {
    initial: { y: -500, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { type: "spring" as const, stiffness: 100, damping: 12 }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-50">

      <div key={key} className="flex flex-col items-center">
        <motion.h1
        {...dropAnimation}
        transition={{ ...dropAnimation.transition, delay: 2.6 }}
        className="text-2xl font-semibold text-pink-600 mb-4 z-50"
      >
        Cie Tambah Tua
      </motion.h1>
        {/* Api Lilin */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.5 }}
          className="w-4 h-6 bg-orange-500 rounded-full rounded-t-3xl shadow-[0_0_15px_#f97316] mb-1 z-50"
        />

        {/* Lilin */}
        <motion.div
          {...dropAnimation}
          transition={{ ...dropAnimation.transition, delay: 1.8 }}
          className="w-6 h-16 bg-white border-2 border-pink-300 rounded-sm z-40 -mb-2"
        />

        {/* Kue Layer Atas */}
        <motion.div
          {...dropAnimation}
          transition={{ ...dropAnimation.transition, delay: 1.2 }}
          className="w-38 h-24 bg-pink-300 rounded-xl border-b-8 border-pink-400 shadow-md z-30"
        />

        {/* Kue Layer Tengah */}
        <motion.div
          {...dropAnimation}
          transition={{ ...dropAnimation.transition, delay: 0.6 }}
          className="w-62 h-24 bg-pink-400 rounded-xl border-b-8 border-pink-500 shadow-md z-20 -mt-2"
        />

        {/* Kue Layer Bawah */}
        <motion.div
          {...dropAnimation}
          transition={{ ...dropAnimation.transition, delay: 0 }}
          className="w-100 h-24 bg-pink-500 rounded-xl border-b-8 border-pink-600 shadow-md z-10 -mt-2"
        />

        {/* Piring */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-120 h-6 bg-gray-300 rounded-full shadow-xl -mt-4 z-0 border-b-4 border-gray-400"
        />
      </div>

      <button 
        onClick={replayAnimation}
        className="mt-16 px-6 py-2 bg-pink-600 text-white rounded-full font-semibold hover:bg-pink-700 transition"
      >
        Ulangi Animasi
      </button>
    </div>
  );
}