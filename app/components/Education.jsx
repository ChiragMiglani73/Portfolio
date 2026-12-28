import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

const Education = () => {
  return (
    <motion.div
      id="education"
      className="bg-dark-theme font-sans w-full min-h-screen flex flex-col justify-center px-[12%] py-20 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="my-auto py-10"
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}

        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <motion.h4
          className="text-center mb-2 text-lg font-ovo text-white"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
  
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Academic Background
        </motion.h4>
        <motion.h2
          className="text-center text-5xl font-ovo mb-16 text-white"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
  
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          My Education
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
  
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* School Card */}
          <motion.div
            className="border-white border-2 hover:shadow-white hover:-translate-y-1 duration-500 bg-dark-theme rounded-2xl shadow-md overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
    
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="w-full h-56 overflow-hidden">
              <Image
                src="/school.png"
                alt="School"
                width={500}
                height={300}
                className="w-full h-full object-cover object-center"
                priority
              />
            </div>
            <div className="p-6">
              <motion.h2
                className="text-2xl font-semibold mb-2 font-ovo text-white"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
        
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                New Green Field School, New Delhi
              </motion.h2>
              <motion.p
                className="mb-1 text-white/70"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
        
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                CBSE Class XII · 2023 · 83.6%
              </motion.p>
              <motion.p
                className="text-white/70"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
        
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                CBSE Class X · 2021 · 92.6%
              </motion.p>
            </div>
          </motion.div>

          {/* College Card */}
          <motion.div
            className="border-white border-2 hover:shadow-white hover:-translate-y-1 duration-500 bg-dark-theme rounded-2xl shadow-md overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
    
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="w-full h-56 overflow-hidden">
              <Image
                src="/college.png"
                alt="College"
                width={500}
                height={300}
                className="w-full h-full object-cover object-center"
                priority
              />
            </div>
            <div className="p-6">
              <motion.h2
                className="text-2xl font-semibold mb-2 font-ovo text-white"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
        
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                Netaji Subhas University of Technology, Delhi
              </motion.h2>
              <motion.p
                className="mb-1 text-white/70"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
        
                transition={{ duration: 0.6, delay: 0.8}}
              >
                B.Tech in Electronics and Communication Engineering
              </motion.p>
              <motion.p
                className="text-white/70"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
        
                transition={{ duration: 0.6, delay: 0.8}}
              >
                Expected graduation in 2027 · CGPA 8.26
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Education;
