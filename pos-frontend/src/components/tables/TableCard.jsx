import React from "react";
import { useNavigate } from "react-router-dom";
import { getAvatarName, getBgColor } from "../../utils";
import { useDispatch } from "react-redux";
import { updateTable } from "../../redux/slices/customerSlice";
import { FaLongArrowAltRight } from "react-icons/fa";
import { motion } from "framer-motion";

const TableCard = ({ id, name, status, initials, seats }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <motion.div
      whileHover={{ scale: status !== "Booked" ? 1.04 : 1, boxShadow: status !== "Booked" ? "0 8px 32px 0 rgba(0,0,0,0.18)" : undefined }}
      whileTap={{ scale: status !== "Booked" ? 0.98 : 1 }}
      onClick={() => {
        if (status === "Booked") {
          alert("This table is already booked.");
          return;
        }
        const table = { tableId: id, tableNo: name };
        dispatch(updateTable({ table }));
        navigate(`/menu`);
      }}
      key={id}
      className={`w-full min-w-[220px] max-w-[320px] hover:bg-[#2c2c2c] bg-[#262626] p-6 rounded-2xl shadow-lg border border-[#232323] transition-all duration-200 ${status === "Booked" ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
      tabIndex={status === "Booked" ? -1 : 0}
      aria-disabled={status === "Booked"}
    >
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[#f5f5f5] text-xl font-semibold flex items-center gap-2">
          Table <FaLongArrowAltRight className="text-[#ababab] ml-2 inline" /> {name}
        </h1>
        <p className={`${status === "Booked" ? "text-green-600 bg-[#2e4a40]" : "bg-[#664a04] text-white"} px-2 py-1 rounded-lg text-xs font-bold`}>
          {status}
        </p>
      </div>
      <div className="flex items-center justify-center mt-5 mb-8">
        <h1
          className={`text-white rounded-full p-5 text-xl shadow-md`}
          style={{ backgroundColor: initials ? getBgColor() : "#1f1f1f" }}
        >
          {typeof initials === "string"
            ? getAvatarName(initials)
            : typeof initials === "number"
            ? initials
            : "N/A"}
        </h1>
      </div>
      <p className="text-[#ababab] text-xs">Seats: <span className="text-[#f5f5f5]">{seats}</span></p>
    </motion.div>
  );
};

export default TableCard;
