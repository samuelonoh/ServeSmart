import React, { useEffect } from "react";
import BottomNav from "../components/shared/BottomNav";
import BackButton from "../components/shared/BackButton";
import { MdRestaurantMenu } from "react-icons/md";
import MenuContainer from "../components/menu/MenuContainer";
import CustomerInfo from "../components/menu/CustomerInfo";
import CartInfo from "../components/menu/CartInfo";
import Bill from "../components/menu/Bill";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

const Menu = () => {
  useEffect(() => {
    document.title = "POS | Menu";
  }, []);

  const customerData = useSelector((state) => state.customer);

  return (
    <section className="bg-[#1f1f1f] min-h-screen flex flex-col md:flex-row gap-3 overflow-x-hidden">
      {/* Left Div */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 80 }}
        className="flex-[3] w-full md:w-3/4 overflow-x-auto md:overflow-y-auto max-h-[calc(100vh-5rem)]"
        aria-label="Menu Section"
      >
        <div className="flex items-center justify-between px-4 md:px-10 py-4 sticky top-0 z-10 bg-[#1f1f1f] shadow-md">
          <div className="flex items-center gap-4">
            <BackButton />
            <h1 className="text-[#f5f5f5] text-xl md:text-2xl font-bold tracking-wider">
              Menu
            </h1>
          </div>
          <div className="flex items-center justify-around gap-4">
            <div className="flex items-center gap-3 cursor-pointer">
              <MdRestaurantMenu className="text-[#f5f5f5] text-2xl md:text-4xl" />
              <div className="flex flex-col items-start">
                <h1 className="text-md text-[#f5f5f5] font-semibold tracking-wide truncate max-w-[120px] md:max-w-[200px]">
                  {customerData.customerName || "Customer Name"}
                </h1>
                <p className="text-xs text-[#ababab] font-medium">
                  Table : {customerData.table?.tableNo || "N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="px-2 md:px-8 pb-4">
          <MenuContainer />
        </div>
      </motion.div>
      {/* Right Div */}
      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 80, delay: 0.1 }}
        className="flex-[1] w-full md:w-1/4 bg-[#1a1a1a] mt-2 md:mt-4 md:mr-3 rounded-lg pt-2 flex flex-col max-h-[calc(100vh-5rem)] overflow-y-auto shadow-xl border border-[#232323]"
        aria-label="Order Details Section"
        tabIndex={0}
      >
        {/* Customer Info */}
        <div className="px-2 md:px-4">
          <CustomerInfo />
        </div>
        <hr className="border-[#2a2a2a] border-t-2 my-2" />
        {/* Cart Items */}
        <div className="flex-1 px-2 md:px-4 overflow-y-auto">
          <CartInfo />
        </div>
        <hr className="border-[#2a2a2a] border-t-2 my-2" />
        {/* Bills */}
        <div className="px-2 md:px-4 pb-4">
          <Bill />
        </div>
      </motion.div>
      <BottomNav />
    </section>
  );
};

export default Menu;
