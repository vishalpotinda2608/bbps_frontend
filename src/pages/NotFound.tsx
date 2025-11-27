import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative backdrop-blur-2xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-12 max-w-lg w-full text-center"
      >
        {/* Accent Glow */}
        <div
          className="absolute inset-0 -z-10 rounded-3xl blur-3xl"
          style={{
            background: "linear-gradient(135deg, #00DBA4 0%, #006b50 100%)",
            opacity: 0.3,
          }}
        />

        {/* Floating Icon Bubble */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mx-auto w-32 h-32 rounded-full flex items-center justify-center shadow-xl mb-6"
          style={{
            background: "linear-gradient(135deg, #00DBA4, #009b78)",
          }}
        >
          <span className="text-5xl font-extrabold text-white drop-shadow-lg">
            ✦
          </span>
        </motion.div>

        {/* 404 Heading */}
        <motion.h1
          initial={{ scale: 0.7 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="text-7xl font-extrabold text-white mb-4 drop-shadow-xl"
        >
          404
        </motion.h1>

        {/* Message */}
        <p className="text-gray-300 text-lg max-w-sm mx-auto mb-8 leading-relaxed">
          The page you're trying to access doesn’t exist.<br />
          Let's take you back safely.
        </p>

        {/* Button */}
        <motion.div whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/"
            className="inline-block text-white font-semibold px-7 py-3 rounded-xl shadow-xl transition-all"
            style={{
              background: "linear-gradient(135deg, #00DBA4, #009b78)",
              boxShadow: "0 8px 25px rgba(0,219,164,0.4)",
            }}
          >
            Return Home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;
