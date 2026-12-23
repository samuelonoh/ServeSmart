import React, { useState, useEffect } from "react";
import BottomNav from "../components/shared/BottomNav";
import OrderCard from "../components/orders/OrderCard";
import BackButton from "../components/shared/BackButton";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getOrders } from "../https/index";
import { enqueueSnackbar } from "notistack";
import { motion } from "framer-motion";

const Orders = () => {
  const [status, setStatus] = useState("all");

  useEffect(() => {
    document.title = "POS | Orders";
  }, []);

  const { data: resData, isError } = useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      return await getOrders();
    },
    placeholderData: keepPreviousData,
  });

  if (isError) {
    enqueueSnackbar("Something went wrong!", { variant: "error" });
  }

  const filteredOrders =
    status === "all"
      ? resData?.data.data
      : resData?.data.data.filter(
          (order) => {
            if (status === "progress") {
              return order.orderStatus?.toLowerCase() === "in progress";
            }
            return order.orderStatus?.toLowerCase() === status;
          }
        );

  // Add status update handler
  const handleStatusChange = (orderId, newStatus) => {
    // Use mutation to update order status
    // You may want to use react-query's useMutation here, but for now, let's use a simple approach
    // This will need to be improved for production (optimistic update, error handling, etc.)
    import("../https/index").then(({ updateOrderStatus }) => {
      updateOrderStatus({ orderId, orderStatus: newStatus }).then(() => {
        // Optionally refetch orders or show a notification
        window.location.reload(); // Quick fix: reload to see status update
      });
    });
  };

  return (
    <section className="bg-[#1f1f1f] min-h-screen flex flex-col">
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 80 }}
        className="flex items-center justify-between px-4 md:px-10 py-4 sticky top-0 z-20 bg-[#1f1f1f] shadow-md"
      >
        <div className="flex items-center gap-4">
          <BackButton />
          <h1 className="text-[#f5f5f5] text-xl md:text-2xl font-bold tracking-wider">
            Orders
          </h1>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          {/*
            // @ts-ignore */}
          {[
            { label: "All", value: "all" },
            { label: "In Progress", value: "progress" },
            { label: "Ready", value: "ready" },
            { label: "Completed", value: "completed" }
          ].map((btn) => (
            <button
              key={btn.value}
              onClick={() => setStatus(btn.value)}
              className={`text-lg px-4 py-2 font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 ${
                status === btn.value
                  ? "bg-yellow-400 text-[#1a1a1a] shadow-lg"
                  : "bg-[#232323] text-[#ababab] hover:bg-[#343434]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="flex-1 w-full px-2 md:px-10 py-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pb-24">
          {filteredOrders && filteredOrders.length > 0 ? (
            filteredOrders.map((order, idx) => (
              <motion.div
                key={order._id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
              >
                <OrderCard
                  order={order}
                  handleStatusChange={handleStatusChange}
                />
              </motion.div>
            ))
          ) : (
            <p className="col-span-full text-gray-500 text-center mt-10">
              No orders available
            </p>
          )}
        </div>
      </motion.div>
      <BottomNav />
    </section>
  );
};

export default Orders;
