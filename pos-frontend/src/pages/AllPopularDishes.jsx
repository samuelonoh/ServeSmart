import React from "react";
import { popularDishes } from "../constants";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/shared/BackButton";

const AllPopularDishes = () => {
  const navigate = useNavigate();
  React.useEffect(() => {
    document.title = "POS | All Popular Dishes";
  }, []);

  return (
    <section className="bg-[#1f1f1f] min-h-screen flex flex-col items-center px-2 md:px-8 py-6 overflow-x-hidden">
      <div className="flex items-center w-full max-w-3xl mb-6 gap-4">
        <BackButton />
        <h1 className="text-2xl md:text-3xl font-bold text-[#f5f5f5] tracking-wide">All Popular Dishes</h1>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 80 }}
        className="w-full max-w-5xl bg-[#1a1a1a] rounded-2xl shadow-lg p-4 md:p-8"
        aria-label="All Popular Dishes List"
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
                className="w-[60px] h-[60px] rounded-full object-cover border-2 border-[#f6b100] mb-2"
              />
              <h2 className="text-[#025cca] font-bold text-lg text-center mb-1">
                {dish.name}
              </h2>
              <p className="text-[#ababab] text-xs font-semibold text-center">
                Orders: <span className="text-[#f6b100]">{dish.numberOfOrders}</span>
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default AllPopularDishes;
