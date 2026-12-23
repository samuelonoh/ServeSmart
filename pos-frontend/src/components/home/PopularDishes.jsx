import React from "react";
import { popularDishes } from "../../constants";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const PopularDishes = () => {
  return (
    <div className="mt-6 pr-2 md:pr-6">
      <div className="bg-[#1a1a1a] w-full rounded-2xl shadow-lg">
        <div className="flex justify-between items-center px-6 py-4">
          <h1 className="text-[#f5f5f5] text-lg font-semibold tracking-wide">
            Popular Dishes
          </h1>
          <Link
            to="/popular-dishes"
            className="text-[#025cca] text-sm font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded-lg px-2 py-1"
            aria-label="View all popular dishes"
          >
            View all
          </Link>
        </div>
        <div className="overflow-y-scroll h-[420px] md:h-[680px] scrollbar-hide grid grid-cols-2 md:grid-cols-3 gap-4 px-6 pb-4">
          {popularDishes.map((dish, idx) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04, duration: 0.4 }}
              className="flex flex-col items-center justify-center border-2 border-[#025cca] bg-[#181e2a] rounded-xl p-4 shadow-sm hover:bg-[#025cca]/10 focus-within:ring-2 focus-within:ring-yellow-400 transition-all duration-200 min-h-[120px] min-w-0 cursor-pointer"
              tabIndex={0}
              aria-label={`Popular dish: ${dish.name}`}
            >
              <img
                src={dish.image}
                alt={dish.name}
                className="w-[56px] h-[56px] rounded-full object-cover border-2 border-[#f6b100] mb-2"
              />
              <h1 className="text-[#025cca] font-bold text-lg text-center mb-1">
                {dish.name}
              </h1>
              <p className="text-[#ababab] text-xs font-semibold text-center">
                Orders:{" "}
                <span className="text-[#f6b100]">{dish.numberOfOrders}</span>
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularDishes;
