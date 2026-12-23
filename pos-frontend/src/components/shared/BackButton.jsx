import React from 'react'
import { IoArrowBackOutline } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom'

const BackButton = () => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(-1)}
      className='border-2 border-[#025cca] bg-transparent hover:bg-[#025cca] hover:text-white text-[#025cca] p-2 text-xl font-bold rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-200 shadow-md flex items-center justify-center min-w-[44px] min-h-[44px]'
      aria-label='Go back'
    >
      <IoArrowBackOutline />
    </button>
  )
}

export default BackButton