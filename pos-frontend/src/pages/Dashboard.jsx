import React, { useState, useEffect } from "react";
import { MdTableBar, MdCategory } from "react-icons/md";
import { BiSolidDish } from "react-icons/bi";
import Metrics from "../components/dashboard/Metrics";
import RecentOrders from "../components/dashboard/RecentOrders";
import Modal from "../components/dashboard/Modal";
import { motion, AnimatePresence } from "framer-motion";

const buttons = [
  { label: "Add Table", icon: <MdTableBar />, action: "table" },
  { label: "Add Category", icon: <MdCategory />, action: "category" },
  { label: "Add Dishes", icon: <BiSolidDish />, action: "dishes" },
];

const tabs = ["Metrics", "Orders", "Payments"];

const Dashboard = () => {
  useEffect(() => {
    document.title = "POS | Admin Dashboard";
  }, []);

  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Metrics");

  const handleOpenModal = (action) => {
    if (action === "table") setIsTableModalOpen(true);
  };

  return (
    <section className="bg-[#1f1f1f] min-h-screen flex flex-col">
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 80 }}
        className="container mx-auto flex flex-col md:flex-row items-center justify-between py-8 md:py-14 px-4 md:px-6 gap-4 md:gap-0"
      >
        <div className="flex flex-wrap items-center gap-3">
          {buttons.map(({ label, icon, action }) => (
            <button
              key={label}
              onClick={() => handleOpenModal(action)}
              className="bg-[#1a1a1a] hover:bg-[#262626] px-8 py-3 rounded-lg text-[#f5f5f5] font-semibold text-md flex items-center gap-2 shadow-md transition-all duration-200"
            >
              {label} {icon}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3 mt-4 md:mt-0">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`px-8 py-3 rounded-lg text-[#f5f5f5] font-semibold text-md flex items-center gap-2 transition-all duration-200 ${
                activeTab === tab
                  ? "bg-yellow-400 text-[#1a1a1a] shadow-lg"
                  : "bg-[#1a1a1a] hover:bg-[#262626]"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </motion.div>
      <AnimatePresence mode="wait">
        {activeTab === "Metrics" && (
          <motion.div
            key="metrics"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex-1"
          >
            <Metrics />
          </motion.div>
        )}
        {activeTab === "Orders" && (
          <motion.div
            key="orders"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex-1"
          >
            <div className="overflow-x-auto">
              <RecentOrders />
            </div>
          </motion.div>
        )}
        {activeTab === "Payments" && (
          <motion.div
            key="payments"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex-1 text-white p-6 container mx-auto"
          >
            Payment Component Coming Soon
          </motion.div>
        )}
      </AnimatePresence>
      {isTableModalOpen && <Modal setIsTableModalOpen={setIsTableModalOpen} />}
    </section>
  );
};

export default Dashboard;
