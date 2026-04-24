import React from 'react'
import { motion } from 'framer-motion'

export default function TeamCard({ name, title, image }) {
  return (
    <div
   
     
      className='services-card py-2 px-1 '>
      <div className='flex items-center gap-5 max-sm:flex-col max-sm:items-center max-sm:text-center '>
        <img src={image} className='w-10 h-10 rounded-full' alt="image" />
        <div>
          <h3 className='mb-2 font-semibold'>{name}</h3>
          <p className='text-xs '>{title}</p>
        </div>
      </div>


    </div>
  )
}
