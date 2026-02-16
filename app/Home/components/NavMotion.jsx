 "use client";
import { motion } from "framer-motion";

export default function NavMotion({ children }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      className="cursor-pointer hover:text-[#0A66C2] transition"
    >
      {children}
    </motion.div>
  );
}
