import React, { useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import assets from '../assets/assets'
import { Link } from 'react-router-dom';
import ThemeButton from './ThemeButton';
import { motion } from 'framer-motion';

export default function NavBar() {
    const { theme } = useTheme();
    const [isOpen, setIsOpen] = useState(false)
    return (
        <motion.nav
        initial = {{opacity: 0 , y:-50}}
        animate = {{opacity: 1 , y: 0}}
        transition={{duration: 0.6 , ease: "easeOut"}}

        className='py-4 container-app bg-nav-bg shadow-md fixed w-full top-0 left-0 z-50 '>
            {/* Content */}
            <div className='flex justify-between items-center'>
                <img src={theme === "dark" ? assets.logo_dark : assets.logo} alt="logo" />
                {/* DeskTopLinks */}
                <ul className='hidden md:flex items-center gap-4 ' >
                    <li><a href="#home" className='border-b-2 border-transparent hover:border-primary  ' >Home</a> </li>
                    <li><a href="#services" className='border-b-2 border-transparent hover:border-primary ' >Services</a></li>
                    <li><a href="#about" className='border-b-2 border-transparent hover:border-primary ' >About</a></li>
                    <li> <a href="#contact" className='border-b-2 border-transparent hover:border-primary ' >Contact </a></li>

                </ul>
                <div className=" items-center gap-4 hidden md:flex">
                    <ThemeButton />
                    <Link to="#contact"
                        className='flex items-center gap-2 bg-primary text-white text-sm px-6 py-2 rounded-full 
                      hover:scale-103 
                      '
                    >
                        Connect <img src={assets.arrow_icon} width={18} />
                    </Link>

                </div>
                {/* burger menu */}
                <div className='md:hidden '>
                    <img src={theme === "dark" ? assets.menu_icon_dark : assets.menu_icon} alt="burger"
                        className='w-10 cursor-pointer'
                        onClick={() => setIsOpen(!isOpen)}
                    />

                </div>
                {/* MobileLinks */}
                <ul className={`flex flex-col gap-4 py-20 md:hidden fixed z-50 w-64 h-screen bg-primary transition-transform duration-300
                    top-0 right-0 items-center text-white ${isOpen ? "translate-x-0" : "translate-x-full"}
                    `}>
                    <img
                        onClick={() => setIsOpen(!isOpen)}
                        src={assets.close_icon} alt="close" className='absolute top-4 right-4 w-5' />
                    <li><a href="#home" onClick={() => setIsOpen(!isOpen)} to="#home" className='' >Home</a> </li>
                    <li><a href="#services" onClick={() => setIsOpen(!isOpen)} to="#services" className=' ' >Services</a></li>
                    <li><a href="#about" onClick={() => setIsOpen(!isOpen)} to="#about" className=' ' >About</a></li>
                    <li> <a href="#contact" onClick={() => setIsOpen(!isOpen)} to="#contact" className=' ' >Contact </a></li>
                    <ThemeButton />

                </ul>


            </div>


        </motion.nav>
    )
}
