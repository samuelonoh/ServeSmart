import React from "react";
import { FaCheckDouble, FaLongArrowAltRight, FaCircle } from "react-icons/fa";
import { getAvatarName } from "../../utils/index";
import { motion } from "framer-motion";

const OrderList = ({ order }) => {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        boxShadow: "0 4px 16px 0 rgba(0,0,0,0.12)",
      }}
      whileTap={{ scale: 0.98 }}
      className="flex items-center gap-5 bg-[#232323] rounded-xl px-4 py-3 mb-2 shadow-md transition-all duration-200 cursor-pointer"
    >
      <button className="bg-[#f6b100] p-3 text-xl font-bold rounded-lg">
        {getAvatarName(order.customerDetails.name)}
      </button>
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-col items-start gap-1">
          <h1 className="text-[#f5f5f5] text-lg font-semibold tracking-wide truncate">
            {order.customerDetails.name}
          </h1>
          <p className="text-[#ababab] text-xs">{order.items.length} Items</p>
          <h1 className="text-[#ababab] text-xs flex items-center gap-1">
            Table{" "}
            <FaLongArrowAltRight className="text-[#ababab] ml-2 inline" />{" "}
            {order.table.tableNo}
          </h1>
        </div>
        <div className="flex flex-col items-end gap-2">
          {order.orderStatus === "Ready" ? (
            <p className="text-green-600 bg-[#2e4a40] px-2 py-1 rounded-lg flex items-center text-xs font-bold">
              <FaCheckDouble className="inline mr-1" /> {order.orderStatus}
            </p>
          ) : (
            <p className="text-yellow-600 bg-[#4a452e] px-2 py-1 rounded-lg flex items-center text-xs font-bold">
              <FaCircle className="inline mr-1" /> {order.orderStatus}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default OrderList;
