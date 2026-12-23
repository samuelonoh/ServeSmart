import React from 'react'
import { motion } from 'framer-motion'

const MiniCard = ({title, icon, number, footerNum}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      className='bg-[#1a1a1a] py-5 px-5 rounded-lg w-full sm:w-1/2 shadow-lg transition-all duration-200'
    >
      <div className='flex items-start justify-between'>
        <h1 className='text-[#f5f5f5] text-lg font-semibold tracking-wide'>{title}</h1>
        <button className={`${title === "Total Earnings" ? "bg-[#02ca3a]" : "bg-[#f6b100]"} p-3 rounded-lg text-[#f5f5f5] text-2xl shadow-md`}>{icon}</button>
      </div>
      <div>
        <h1 className='text-[#f5f5f5] text-4xl font-bold mt-5'>{title === "Total Earnings" ? `₹${number}` : number}</h1>
        <h1 className='text-[#f5f5f5] text-lg mt-2'><span className='text-[#02ca3a]'>{footerNum}%</span> than yesterday</h1>
      </div>
    </motion.div>
  )
}

export default MiniCard