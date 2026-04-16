"use client";

import { motion } from "framer-motion";
import { HeroToggle } from "./HeroToggle";
import { ArrowRight, Download } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/20 blur-[150px]" />
      </div>

      <div className="container px-6 mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left space-y-8"
        >
          <div className="space-y-4">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-blue-500 dark:text-blue-400 font-medium tracking-wide uppercase text-sm"
            >
              Software Engineer & Designer
            </motion.h2>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.1]">
              Building digital{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
                experiences
              </span>{" "}
              that matter.
            </h1>
            <p className="text-lg lg:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto lg:mx-0">
              I specialize in creating high-performance, dynamic web applications with modern architectures like Next.js, Framer Motion, and Tailwind CSS.
            </p>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
          >
            <button className="flex items-center gap-2 bg-foreground text-background px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform">
              View Work <ArrowRight className="w-5 h-5" />
            </button>
            <button className="flex items-center gap-2 bg-transparent border border-foreground/10 px-8 py-4 rounded-full font-medium hover:bg-foreground/5 transition-colors">
              <Download className="w-5 h-5" /> Resume
            </button>
          </motion.div>
        </motion.div>

        {/* Media Block (Toggle) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex-1 w-full flex justify-center lg:justify-end"
        >
          <HeroToggle />
        </motion.div>
      </div>
    </section>
  );
}
