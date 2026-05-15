"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-[80vh] flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-100 to-purple-100 dark:from-slate-900 dark:to-purple-950 px-4 transition-colors">
      
      {/* High Visibility Heading */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
        Build Your Future
      </h1>

      {/* Slide-Up Subtitle Description */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mt-4 text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-md"
      >
        Learn. Grow. Succeed.
      </motion.p>

      {/* Button Accent Element */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg transition-colors"
      >
        Get Started
      </motion.button>

    </section>
  );
}