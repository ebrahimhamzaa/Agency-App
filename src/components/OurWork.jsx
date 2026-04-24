import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import { motion } from 'framer-motion'

export default function OurWork() {
    const workData = [
        {
            title: "Mobile app marketing",
            description: "we turn bold ideas into powerfull didgital solutions",
            image: assets.work_mobile_app
        },
        {
            title: "Dashboard Management",
            description: "we  help you to create marketing stratigy",
            image: assets.work_dashboard_management
        },
        {
            title: "Fitness app Solutions",
            description: "we  help you to build a string  social media ",
            image: assets.work_fitness_app
        },
    ]
    return (
        <motion.div
        initial = "hidden"
        whileInView="visible"
        viewport={{once: true}}
        transition={{staggerChildren: 0.2}}
        className='container-app pt-20'>
            <Title title="Our latest work" text="from strtegy to excution , we craft digital solutons" />
            <div

                className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-5 '>
                {workData.map((w, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6}}
                        key={index} className='cursor-pointer hover:scale-105 duration-500 transition-transform transform'>
                        <img src={w.image} alt="image-work" />
                        <h3 className='my-3 font-semibold text-lg'>{w.title}</h3>
                        <p className='text-sm opacity-60'>
                            {w.description}
                        </p>

                    </motion.div>
                ))}
            </div>


        </motion.div>
    )
}
