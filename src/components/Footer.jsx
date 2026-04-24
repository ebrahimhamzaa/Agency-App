import React from 'react'
import { useTheme } from '../hooks/useTheme'
import assets from '../assets/assets';

export default function Footer() {
    const {theme} = useTheme();
  return (
    <div className='bg-footer mt-20'>
        <div className='container-app pt-15   '>
        {/* FooterTop */}

        <div className='flex justify-between flex-col md:flex-row max-sm:text-center  items-center border-b border-gray-300 pb-2'>
            <div className='space-y-3' >
                <img src={theme === "dark" ? assets.logo_dark: assets.logo} className='max-sm:mx-auto' alt="logo" />
                <p className='max-w-sm mt-2 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia enim odit consectetur quidem aperiam tempore.</p>
                <div className=' mt-5 flex gap-3 max-sm:justify-center '>
                <a href="#home" className='' >Home</a>
                <a href="#services" className='' >Services</a>
                <a href="#about" className='' >About</a>
                <a href="#contact" className='' >Contact</a>

                </div>


            </div>
            <div className='max-sm:mt-5'>
             <p className='mb-2'>Loremelit. Officia enim odit consectetur quidem aperiam tempore.</p>
             <div className='flex gap-2'>
                <input type="email" placeholder='Enter your email' className='border outline-none px-3 py-2 w-full rounded-lg border-gray-300 text-sm bg-white ' />
                <button className='bg-primary text-white rounded-lg px-4 cursor-pointer   '>Subscribe</button>

             </div>


            </div>

        </div>
        <div className='py-4 flex justify-between items-center flex-col md:flex-row max-sm:gap-4'>
            <p className='text-sm text-p-text'> Copyright 2026&copy; HamzaCode. All Right Reserved.</p>
            <div className='flex items-center gap-3 '>
                <img src={assets.facebook_icon} alt="facebook_icon" />
                <img src={assets.twitter_icon} alt="twitter_icon" />
                <img src={assets.instagram_icon} alt="instagram_icon" />
                <img src={assets.linkedin_icon} alt="linkedin_icon" />

            </div>
        </div>
      
    </div>
    </div>
  )
}
