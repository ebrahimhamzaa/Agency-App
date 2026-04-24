import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'
import ServicesCard from './ServicesCard'
import TeamCard from './TeamCard'
import { motion } from 'framer-motion'

export default function Team() {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
            id='about' className='container-app pt-20'>
            <Title title="Meet the  team" text="A passionate team of digital expert dedicated to your brands success" />
            <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 mt-5 '>
                {teamData.map((team, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{once: true}}

                        key={index}>
                        <TeamCard image={team.image} title={team.title} name={team.name} />

                    </motion.div>
                ))}
            </div>


        </motion.div>
    )
}
