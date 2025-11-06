import React, { useState } from 'react';
import pic from '../../../assets/logo.png';
import { FaTelegramPlane } from "react-icons/fa";
import { CiMenuBurger, CiSearch, CiShoppingCart } from 'react-icons/ci';
import { IoClose } from "react-icons/io5"; // For close icon

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className='shadow-2xl'>
      <div className='flex items-center justify-between w-11/12 mx-auto px-6 py-4'>
        
        {/* Logo */}
        <div className='flex gap-2 items-center'>
          <h1 className='w-10'>
            <img src={pic} alt="logo" />
          </h1>
          <h1 className='text-3xl font-semibold'>Bloger</h1>
        </div>

        {/* Menu Section */}
        <div className='flex items-center gap-6'>
          
          {/* Desktop Menu */}
          <div className='hidden lg:flex gap-6'>
            <p>Home</p>
            <p>Life Style</p>
            <p>Feature</p>
            <p>Post Layout</p>
            <p>Contact</p>
          </div>

          {/* Join Button (Desktop Only) */}
          <div className='hidden lg:flex items-center gap-3 bg-[#fe5672] px-2 py-1 rounded-md text-white'>
            <FaTelegramPlane />
            <h1>Join Now</h1>
          </div>

          {/* Icons (Desktop Only) */}
          <div className='hidden lg:flex items-center gap-6 text-2xl'>
            <CiSearch />
            <CiShoppingCart />
          </div>

          {/* Mobile Menu Icon */}
          <div className='lg:hidden text-3xl cursor-pointer' onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <IoClose /> : <CiMenuBurger />}
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className='lg:hidden bg-white shadow-md py-4 px-6 flex flex-col gap-4 text-lg font-medium'>
          <p>Home</p>
          <p>Life Style</p>
          <p>Feature</p>
          <p>Post Layout</p>
          <p>Contact</p>
          <div className='flex items-center gap-3 bg-[#fe5672] px-3 py-2 rounded-md text-white w-max'>
            <FaTelegramPlane />
            <h1>Join Now</h1>
          </div>
          <div className='flex gap-6 text-2xl'>
            <CiSearch />
            <CiShoppingCart />
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
