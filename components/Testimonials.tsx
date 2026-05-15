"use client";
import { motion } from "framer-motion";

export default function Testimonials() {
  return (
    <section className="p-10 text-center overflow-hidden bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors">
      {/* Title Slides In From Left */}
      <motion.h2
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-bold"
      >
        Testimonials
      </motion.h2>

      {/* Review Text Slides In From Right */}
      <motion.p
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="mt-4 text-gray-600 dark:text-gray-300"
      >
        "Amazing learning experience!" - Student
      </motion.p>
    </section>
  );
}