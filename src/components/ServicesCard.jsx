import React from 'react'
import { motion } from 'framer-motion'

export default function ServicesCard({services }) {
  return (
    <motion.div
    initial = {{opacity: 0 , y: 30}}
    whileInView = {{opacity: 1 , y: 0}}
    transition={{duration: 0.6 , delay :0.2}}

    className='services-card max-w-lg p-2  '>
        <div className='flex items-center gap-5'>
            <img src={services.icon} alt="serv-image" />
            <div>
                <h5>{services.title}</h5>
                <p>{services.description}</p>

            </div>

        </div>
       
       
    </motion.div>
  )
}
