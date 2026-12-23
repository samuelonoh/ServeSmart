import React from "react";
import { FaSearch, FaUserCircle, FaBell } from "react-icons/fa";
import logo from "../../assets/images/logo.png";
import { useDispatch, useSelector } from "react-redux";
import { IoLogOut } from "react-icons/io5";
import { useMutation } from "@tanstack/react-query";
import { logout } from "../../https";
import { removeUser } from "../../redux/slices/userSlice";
import { useNavigate } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { motion } from "framer-motion";

const Header = () => {
  const userData = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutMutation = useMutation({
    mutationFn: () => logout(),
    onSuccess: (data) => {
      dispatch(removeUser());
      navigate("/auth");
    },
    onError: (error) => {
      console.log(error);
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <header
      className="flex flex-col md:flex-row justify-between items-center py-4 px-4 md:px-8 bg-[#1a1a1a] shadow-md sticky top-0 z-30 gap-2 md:gap-0"
      role="banner"
    >
      {/* LOGO */}
      <motion.div
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => navigate("/")}
        className="flex items-center gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded-lg"        tabIndex={0}
        aria-label="Go to Home"
      >
        <img src={logo} className="h-8 w-8" alt="servesmart logo" />
        <h1 className="text-lg font-semibold text-[#f5f5f5] tracking-wide">
          ServeSmart
        </h1>
      </motion.div>
      {/* SEARCH */}
      <nav
        className="flex items-center gap-4 bg-[#1f1f1f] rounded-[15px] px-5 py-2 w-full md:w-[500px] mt-2 md:mt-0"
        aria-label="Main navigation"
      >
        <FaSearch className="text-[#f5f5f5]" />
        <input
          type="text"
          placeholder="Search"
          className="bg-[#1f1f1f] outline-none text-[#f5f5f5] flex-1 focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded-lg px-2"
          aria-label="Search"
        />
      </nav>
      {/* LOGGED USER DETAILS */}
      <div className="flex items-center gap-4 mt-2 md:mt-0">
        {userData.role === "Admin" && (
          <motion.div
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigate("/dashboard")}
            className="bg-[#1f1f1f] rounded-[15px] p-3 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-400"
            tabIndex={0}
            aria-label="Go to Dashboard"
          >
            <MdDashboard className="text-[#f5f5f5] text-2xl" />
          </motion.div>
        )}
        <motion.div
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.96 }}
          className="bg-[#1f1f1f] rounded-[15px] p-3 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-400"
          tabIndex={0}
          aria-label="Notifications"
        >
          <FaBell className="text-[#f5f5f5] text-2xl" />
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.96 }}
          className="flex items-center gap-3 cursor-pointer focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded-lg"
          tabIndex={0}
          aria-label="User menu"
        >
          <FaUserCircle className="text-[#f5f5f5] text-4xl" />
          <div className="flex flex-col items-start">
            <h1 className="text-md text-[#f5f5f5] font-semibold tracking-wide">
              {userData.name || "TEST USER"}
            </h1>
            <p className="text-xs text-[#ababab] font-medium">
              {userData.role || "Role"}
            </p>
          </div>
          <IoLogOut
            onClick={handleLogout}
            className="text-[#f5f5f5] ml-2 hover:text-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded-full"
            size={40}
            aria-label="Logout"
            tabIndex={0}
          />
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
