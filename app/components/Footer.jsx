import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'

const email = 'chiragmiglani73@gmail.com'

const Footer = () => {
  return (
    <div className='mt-10'>
      <div className='text-center'>
        <Image src={assets.logo_dark} alt='' className='w-30 mx-auto '/>
        <a href={`mailto:${email}`} className='flex items-center justify-center gap-2 px-4 text-sm sm:text-base hover:underline'>
            <Image src={assets.mail_icon_dark} alt='' className='w-6'/>
            {email}
        </a>
      </div>

      <div className='text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6'>
        <p>© {new Date().getFullYear()} Chirag Miglani. All rights reserved.</p>
        <ul className='flex items-center gap-10 justify-center mt-4 sm:mt-0' >
            <li className='hover:text-violet-300 transition-colors duration-300'><a target='_blank' href='https://github.com/ChiragMiglani73'>GitHub</a></li>
            <li className='hover:text-violet-300 transition-colors duration-300'><a target='_blank' href='https://www.linkedin.com/in/chirag-miglani/'>LinkedIn</a></li>
            <li className='hover:text-violet-300 transition-colors duration-300'><a target='_blank' rel='noopener noreferrer' href='https://leetcode.com/u/D9qTVvsYJj/'>LeetCode</a></li>
        </ul>
      </div>
    </div>
  )
}

export default Footer
