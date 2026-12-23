import React, { useEffect } from "react";
import BottomNav from "../components/shared/BottomNav";
import Greetings from "../components/home/Greetings";
import { BsCashCoin } from "react-icons/bs";
import { GrInProgress } from "react-icons/gr";
import MiniCard from "../components/home/MiniCard";
import RecentOrders from "../components/home/RecentOrders";
import PopularDishes from "../components/home/PopularDishes";
import { motion } from "framer-motion";

const Home = () => {
  useEffect(() => {
    document.title = "POS | Home";
  }, []);

  return (
    <section className="bg-[#1f1f1f] min-h-screen flex flex-col md:flex-row gap-4 md:gap-6 overflow-x-hidden">
      {/* Left Div */}
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 80 }}
        className="flex-[3] w-full flex flex-col gap-4 md:gap-8 px-2 md:px-8 py-4 md:py-8"
      >
        <Greetings />
        <div className="flex flex-col sm:flex-row items-center w-full gap-4 md:gap-8 mt-4">
          <MiniCard title="Total Earnings" icon={<BsCashCoin />} number={512} footerNum={1.6} />
          <MiniCard title="In Progress" icon={<GrInProgress />} number={16} footerNum={3.6} />
        </div>
        <RecentOrders />
      </motion.div>
      {/* Right Div */}
      <motion.div
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 80, delay: 0.1 }}
        className="flex-[2] w-full md:w-2/5 mt-4 md:mt-0 pr-2 md:pr-6"
      >
        <PopularDishes />
      </motion.div>
      <BottomNav />
    </section>
  );
};

export default Home;
