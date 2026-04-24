import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServicesCard from './ServicesCard'
import { motion } from 'framer-motion'
export default function Services() {
   const srvData = [
    {
        title: "Advertising",
        description: "we turn bold ideas into powerfull digital solutions  that connect ",
        icon: assets.ads_icon
    
    },
    {
        title: "Content marketing",
        description: "we  help you to excute your plan",
        icon: assets.marketing_icon
    
    },
    {
        title: "Content writing",
        description: "we  help you to create marketing stratigy",
        icon: assets.content_icon
    
    },
    {
        title: "Social media",
        description: "we  help you to build a string  social media ",
        icon: assets.social_icon
    
    },

   ]

  return (
    <motion.div
    initial = "hidden"
    whileInView="visible"
    viewport={{once: true}}
    transition={{staggerChildren: 0.2}}
    
   
    id='services' className='container-app pt-20'>
        <Title title="How can we help you?" text ="we turn bold ideas into powerfull digital solutions  that connec" />
        <div className='grid grid-cols-1 md:grid-cols-2 mt-2'>
             {srvData.map((serv , index)=> (
                <ServicesCard key={index} services = {serv} />
            
         ))}

        </div>

      
    </motion.div>
  )
}
