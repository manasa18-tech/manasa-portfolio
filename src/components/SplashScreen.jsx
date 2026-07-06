import { motion } from "framer-motion";

const SplashScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 bg-black flex items-center justify-center z-[9999]"
    >
      <div className="text-center">

        <h1 className="text-7xl md:text-9xl font-extrabold text-white tracking-widest">
          MANASA
        </h1>

        <div className="flex items-center justify-center gap-4 mt-8">

          <div className="w-20 h-[2px] bg-red-500"></div>

          <div className="w-3 h-3 rotate-45 border-2 border-red-500"></div>

          <div className="w-20 h-[2px] bg-red-500"></div>

        </div>

        <p className="mt-8 text-xl uppercase tracking-[8px] text-gray-300">
          Welcome to My Portfolio
        </p>

        <p className="mt-4 text-red-500 text-lg">
          Crafting Modern Web Experiences
        </p>

        {/* Loading */}

        <div className="mt-10 w-64 h-1 bg-gray-800 rounded-full mx-auto overflow-hidden">

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2 }}
            className="h-full bg-red-500"
          />

        </div>

        <p className="mt-4 text-gray-400 tracking-[6px]">
          LOADING...
        </p>

      </div>
    </motion.div>
  );
};

export default SplashScreen;