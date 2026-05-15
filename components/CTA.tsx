"use client";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="p-10 text-center bg-blue-600 text-white">

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-3xl font-bold"
      >
        Ready to Start?
      </motion.h2>

      <motion.button
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="mt-4 bg-white text-blue-600 px-6 py-3 rounded-xl"
      >
        Join Now
      </motion.button>

    </section>
  );
}