import React from 'react'
import Image from 'next/image'
import { assets, infoList, toolsData } from '@/assets/assets'
import {motion} from "motion/react"


const About = () => {
  return (
    <motion.div id='about' className='w-full px-[12%] py-10 scroll-mt-20'
    initial={{opacity:0}}
     whileInView={{opacity:1}}
     transition={{duration:1}}>

      <motion.h4 className='text-center mb-2 text-lg font-ovo'
      initial={{y:-20,opacity:0}}
      whileInView={{y:0,opacity:1}}
      transition={{duration:0.5,delay:0.3}}
      >Introduction</motion.h4>

      <motion.h2 className='text-center text-5xl font-ovo'
      initial={{y:30,opacity:0}}
      whileInView={{y:0,opacity:1}}
      transition={{duration:0.5,delay:0.5}}
      >About Me</motion.h2>

      <motion.div
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      transition={{duration:0.8}}
       className='mx-auto my-12 grid max-w-[68rem] gap-10 lg:grid-cols-[1fr_2fr] lg:gap-x-12'>
        <motion.div
        initial={{opacity:0,scale:0.9}}
        whileInView={{opacity:1,scale:1}}
        transition={{duration:0.6}}
         className='relative mx-auto w-full max-w-xs lg:max-w-none'>
            <Image src={assets.profile_img} alt='Chirag Miglani' className='w-full rounded-3xl lg:absolute lg:h-full lg:object-cover'/>
        </motion.div>
        <motion.div
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.6,delay:0.8}}
         className='min-w-0'>
            <p className='mb-6 font-ovo leading-7'>
            I enjoy turning complex problems into simple, usable software. I work across the full stack, from designing interfaces to building APIs and modeling data. I use my knowledge of data structures and algorithms to choose efficient solutions and write code that’s easy to read, test and maintain.
            </p>
            <motion.ul
            initial={{opacity:0}}
            whileInView={{opacity:1}}
            transition={{duration:0.8,delay:0.9}}
             className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
                {infoList.map(({iconDark,title,description},index)=>(
                    <motion.li
                     className="border-[0.5px] rounded-xl p-4 xl:p-5 cursor-pointer duration-500 hover:bg-[#2a004a] hover:shadow-white hover:-translate-y-1 border-white" key={index}>
                        <Image src={iconDark} alt={title} className='w-7'/>
                        <h3 className="my-4 font-semibold text-white">{title}</h3>
                        <p className="text-sm text-white/70">{description}</p>
                    </motion.li>
                ))}
            </motion.ul>
        </motion.div>
        <div className='text-center lg:col-start-2 lg:text-left'>
            <motion.h4
            initial={{y:20,opacity:0}}
            whileInView={{y:0,opacity:1}}
            transition={{duration:0.5,delay:0.9}}
             className="mb-4 text-xl font-ovo text-white">Tools and platforms</motion.h4>
            <motion.ul
            initial={{opacity:0}}
            whileInView={{opacity:1}}
            transition={{duration:0.6,delay:0.9}}
             className='flex flex-wrap items-center justify-center gap-3 sm:gap-5 lg:justify-start'>
                {toolsData.map(({ name, icon }) => (
                    <motion.li
                    whileHover={{scale:1.1}}
                     className='flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 rounded-lg bg-white' key={name}>
                        <Image src={icon} alt={name} className='w-5 sm:w-7 h-auto'/>
                    </motion.li>
                ))}
            </motion.ul>

        </div>
      </motion.div>
    </motion.div>
  )
}

export default About
