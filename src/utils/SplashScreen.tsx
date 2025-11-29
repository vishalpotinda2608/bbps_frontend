import React from "react";
import { BHARAT_CONNECT, POWER_BY_NPST, SPLASH_LOGO } from "@/constants/images";
import { motion } from "framer-motion";

const SplashScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">

      {/* Animated Logo */}
      <motion.img
        src={SPLASH_LOGO}
        alt="Bharat Connect Logo"
        className="w-40 max-w-[80vw] h-auto"
        initial={{ scale: 0.9, opacity: 1 }}
        animate={{ scale: [1, 1.08, 1], opacity: 1 }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Powered by */}
      <motion.div
        className="fixed bottom-8 flex justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
      >
        <img
          src={POWER_BY_NPST}
          alt="Powered by NPST"
          className="w-100 h-auto opacity-90"
        />
      </motion.div>
    </div>
  );
};

export default SplashScreen;
