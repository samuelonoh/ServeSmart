import React from "react";
import { FaCheckDouble, FaLongArrowAltRight, FaCircle } from "react-icons/fa";
import { formatDateAndTime, getAvatarName } from "../../utils/index";
import { motion } from "framer-motion";

const OrderCard = ({ order, handleStatusChange }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03, boxShadow: "0 8px 32px 0 rgba(0,0,0,0.25)" }}
      whileTap={{ scale: 0.98 }}
      className="bg-[#232323] rounded-2xl p-6 shadow-lg flex flex-col gap-2 min-w-[260px] max-w-full transition-all duration-200 border border-[#232323] hover:border-yellow-400"
    >
      <div className="flex items-center gap-5">
        <button className="bg-[#f6b100] p-3 text-xl font-bold rounded-lg shadow-md">
          {getAvatarName(order.customerDetails.name)}
        </button>
        <div className="flex flex-col gap-1 flex-1">
          <h1 className="text-[#f5f5f5] text-lg font-semibold tracking-wide truncate">
            {order.customerDetails.name}
          </h1>
          <p className="text-[#ababab] text-xs truncate">
            #{Math.floor(new Date(order.orderDate).getTime())} / Dine in
          </p>
          <p className="text-[#ababab] text-xs truncate flex items-center gap-1">
            Table{" "}
            <FaLongArrowAltRight className="text-[#ababab] ml-1 inline" />{" "}
            {order.table.tableNo}
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <select
            className="bg-[#1a1a1a] text-[#f5f5f5] border border-gray-500 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={order.orderStatus}
            onChange={(e) => handleStatusChange(order._id, e.target.value)}
            aria-label="Change order status"
          >
            <option value="In Progress">In Progress</option>
            <option value="Ready">Ready</option>
            <option value="Completed">Completed</option>
          </select>
          {order.orderStatus === "Ready" ? (
            <>
              <p className="text-green-600 bg-[#2e4a40] px-2 py-1 rounded-lg flex items-center text-xs font-bold">
                <FaCheckDouble className="inline mr-1" /> {order.orderStatus}
              </p>
              <p className="text-[#ababab] text-xs flex items-center">
                <FaCircle className="inline mr-1 text-green-600" /> Ready to serve
              </p>
            </>
          ) : order.orderStatus === "Completed" ? (
            <p className="text-blue-500 bg-blue-100 px-2 py-1 rounded-lg text-xs font-bold">
              Completed
            </p>
          ) : (
            <>
              <p className="text-yellow-600 bg-[#4a452e] px-2 py-1 rounded-lg flex items-center text-xs font-bold">
                <FaCircle className="inline mr-1" /> {order.orderStatus}
              </p>
              <p className="text-[#ababab] text-xs flex items-center">
                <FaCircle className="inline mr-1 text-yellow-600" /> Preparing your
                order
              </p>
            </>
          )}
        </div>
      </div>
      <div className="flex justify-between items-center mt-4 text-[#ababab] text-xs">
        <p>{formatDateAndTime(order.orderDate)}</p>
        <p>{order.items.length} Items</p>
      </div>
      <hr className="w-full mt-4 border-t-1 border-gray-700" />
      <div className="flex items-center justify-between mt-4">
        <h1 className="text-[#f5f5f5] text-lg font-semibold">Total</h1>
        <p className="text-[#f5f5f5] text-lg font-semibold">
          ₹{order.bills.totalWithTax.toFixed(2)}
        </p>
      </div>
    </motion.div>
  );
};

export default OrderCard;
