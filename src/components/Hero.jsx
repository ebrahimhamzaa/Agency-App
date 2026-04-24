import React from 'react'
import assets from '../assets/assets'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <div id='home' className='py-30 flex items-center flex-col text-center container-app overflow-hidden '>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}



        className='flex border border-gray-300 items-center gap-2 p-1.5 pr-4 rounded-full'>
        <img src={assets.group_profile} alt="group" className='w-20' />
        <p className='text-sm font-medium'>Trusted by  10k+ people</p>
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        viewport={{ once: true }}

        className='max-w-5xl mt-7'>Turning imagination into <span className='gradient-text'>digital</span> impact.</motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
        viewport={{ once: true }}
        className='max-w-4/5 sm:max-w-lg mt-3 text-sm sm:text-lg font-medium  text-p-text '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum sapiente nostrum sunt debitis, magnam magni.</motion.p>

      <motion.div
         initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
        viewport={{ once: true }}

        className='relative  max-w-3xl w-full mt-3 '>
        <img src={assets.hero_img} alt="hero" />
        <img src={assets.bgImage1} className='gradient-img ' alt="gradient" />
      </motion.div>
    </div>
  )
}
