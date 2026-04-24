import React from 'react'
import { useTheme } from '../hooks/useTheme'
import assets from '../assets/assets';

export default function ThemeButton() {

    const {theme ,toggleTheme } = useTheme();
  return (
    <>
      <button
      onClick={toggleTheme}
      className='border w-8 h-8 rounded-full flex items-center justify-center'>
        <img className='w-4 h-4' src={theme === "dark" ? assets.sun_icon : assets.moon_icon} alt="Toggle theme" />
      </button>
      
    </>
  )
}
