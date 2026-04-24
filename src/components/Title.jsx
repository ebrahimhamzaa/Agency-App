import React from 'react'
import { teamData } from '../assets/assets'
import { motion } from 'framer-motion'
export default function Title({title , text}) {
  return (
    <motion.div
     initial = {{opacity: 0 , y:50}}
      whileInView = {{opacity: 1 , y: 0}}
      transition={{duration: 0.6}}
    className='text-center'>
        <h2 className='mb-4 text-3xl sm:text-5xl font-medium text-title'>{title}</h2>
        <p className='text-p-text'>{text}</p>
       
      
    </motion.div>
  )
}
