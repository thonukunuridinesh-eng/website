"use client";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  isLoading: boolean;
}

export default function Loader({ isLoading }: LoaderProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center bg-white dark:bg-slate-950 z-50"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Top-Level Cinematic Scaling Wrapper */}
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 1.2 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="flex items-center justify-center"
          >
            {/* Glowing Logo Content */}
            <motion.div
              animate={{
                textShadow: [
                  "0px 0px 0px rgba(37,99,235,0)",
                  "0px 0px 20px rgba(37,99,235,0.8)",
                  "0px 0px 0px rgba(37,99,235,0)",
                ],
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 2,
                ease: "easeInOut"
              }}
              className="text-4xl font-bold text-blue-600 dark:text-blue-400"
            >
              JGUNI
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}