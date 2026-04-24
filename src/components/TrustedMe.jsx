import React from 'react'
import { company_logos } from '../assets/assets'
import { motion } from 'framer-motion'

export default function TrustedMe() {
  return (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 , delay: 0.5 }}
        viewport={{ once: true }}
    className='container-app  text-center '>
        <p className=' text-p-text max-w-3xl mx-auto '>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <div className='flex items-center justify-center gap-7 flex-wrap mt-7'>
            {company_logos.map((logo , index)=> (
                <img key={index} src={logo} alt="c_logo" className='max-h-5 sm:max-h-7 ' />
                
            ))}

        </div>
      
    </motion.div>
  )
}
