"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export function HeroToggle() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="relative w-full max-w-lg aspect-square lg:aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10 glass-panel bg-white/5 dark:bg-black/20 backdrop-blur-md">
      <AnimatePresence mode="popLayout">
        {!showVideo ? (
          <motion.div
            key="image"
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 1.1, rotateY: 10 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full">
            <Image
              src="/hero_portrait.png"
              alt="Aman"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        ) : (
          <motion.div
            key="video"
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 1.1, rotateY: 10 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full bg-black flex items-center justify-center text-white/50 text-sm">
            {/* Ideally replace with real <video> element */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
              poster="/hero_portrait.png">
              <source src="/Aman_rajbhar.webm" type="webm" />
              Your browser does not support the video tag.
            </video>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 p-1 bg-black/40 backdrop-blur-xl rounded-full border border-white/10 z-10 transition-transform hover:scale-105">
        <button
          onClick={() => setShowVideo(false)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            !showVideo
              ? "bg-white text-black shadow-lg"
              : "text-white/70 hover:text-white"
          }`}>
          Photo
        </button>
        <button
          onClick={() => setShowVideo(true)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            showVideo
              ? "bg-white text-black shadow-lg"
              : "text-white/70 hover:text-white"
          }`}>
          Reel
        </button>
      </div>
    </div>
  );
}
