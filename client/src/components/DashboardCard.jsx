import { memo } from "react";
import { motion } from "framer-motion";

function DashboardCard({
  title,
  value,
  icon,
  color = "bg-[#7A9B76]",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -3 }}
      className="bg-white border border-[#E6ECE3] rounded-3xl shadow-sm hover:shadow-md transition p-5 md:p-6 flex justify-between items-center"
    >
      <div>
        <p className="text-sm md:text-base text-gray-500 font-medium">
          {title}
        </p>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2D3A2E] mt-2">
          {value}
        </h2>
      </div>

      <div
        className={`${color} w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl`}
      >
        {icon}
      </div>
    </motion.div>
  );
}

export default memo(DashboardCard);