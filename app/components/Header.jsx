import Image from 'next/image'
import { assets } from '@/assets/assets'
import React from 'react'
import { motion } from "motion/react"

const Header = () => {
  return (
    <div id='top' className='w-11/12 max-w-3xl text-center mx-auto min-h-screen pt-28 pb-12 flex flex-col items-center justify-center gap-4'>
      <motion.div
      initial={{scale:0}}
      whileInView={{scale:1}}
      transition={{duration:0.8,type:"spring",stiffness:100}}
      >
        <Image src={assets.profile_img} alt='' className='rounded-full w-32 h-32'/>
      </motion.div>
      <motion.h3
       initial={{y:-20,opacity:0}}
       whileInView={{y:0,opacity:1}}
       transition={{duration:0.6,delay:0.3}}
      className='flex items-end gap-2 text-xl md:text-2xl mb-3 font-ovo'>Hi! I'm Chirag Miglani <Image src={assets.hand_icon} alt='' className='w-6'/> </motion.h3>

      <motion.h1
       initial={{y:-30,opacity:0}}
       whileInView={{y:0,opacity:1}}
       transition={{duration:0.8,delay:0.5}}
       className='text-4xl sm:text-6xl font-ovo'>Full-Stack Developer</motion.h1>
      <motion.p
       initial={{opacity:0}}
       whileInView={{opacity:1}}
       transition={{duration:0.6,delay:0.7}}
       className='max-w-2xl mx-auto font-ovo'>
       I’m a B.Tech student at Netaji Subhas University of Technology in New Delhi. I build full-stack web applications with a focus on performance and reliability.
      </motion.p>
      <div className='flex flex-col sm:flex-row items-center gap-4 mt-4'>
        <motion.a
         initial={{y:30,opacity:0}}
         whileInView={{y:0,opacity:1}}
         transition={{duration:0.6,delay:1}}
         href='#contact' className="px-10 py-3 border rounded-full flex items-center gap-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border-white bg-transparent text-white hover:bg-white/10 hover:shadow-white/20">
          contact me <Image src={assets.right_arrow_white} alt='' className='w-4'/>
        </motion.a>
        <motion.a
        initial={{y:30,opacity:0}}
        whileInView={{y:0,opacity:1}}
        transition={{duration:0.6,delay:1.2}}
         href='/Chirag-Resume.pdf' download className="px-10 py-3 border rounded-full flex items-center gap-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border-violet-200 bg-violet-200 text-violet-950 hover:bg-violet-100 hover:shadow-violet-200/20">
          My resume <Image src={assets.download_icon} alt='' className='w-4'/>
        </motion.a>
      </div>
    </div>
  )
}

export default Header
