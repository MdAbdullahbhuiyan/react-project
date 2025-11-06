import React from 'react';
import { FaFacebook, FaInstagramSquare, FaTelegram } from 'react-icons/fa';
import { FaMeta } from 'react-icons/fa6';


const TopHeader = () => {
    return (
        <div className='bg-linear-to-r from-[#5885fd] to-[#fe5672]  '>
            <div className='flex justify-center lg:justify-between items-center gap-6 w-11/12 mx-auto px-6 py-2 text-white'>
                <div className='flex gap-5'>
                    <FaFacebook />
                    <FaTelegram />
                    <FaInstagramSquare/>
                    <FaMeta/>
                  
                    </div>
                <div className='hidden lg:block'>
                    <ul className=' flex gap-5'>
                        <li><a href="">About us</a></li>
                         <li><a href="">Our Story</a></li>                        
                         <li><a href="">Projects</a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default TopHeader;