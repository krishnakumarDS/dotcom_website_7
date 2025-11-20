import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const heroVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.3 } },
  };

  return (
    <section id="hero" className="bg-dci-lightblue py-24">
      <div className="container mx-auto px-6 text-center">
        <motion.h1
          className="text-5xl font-bold text-dci-darkblue mb-4"
          variants={heroVariants}
          initial="hidden"
          animate="visible"
        >
          Innovating Digital Solutions
        </motion.h1>
        <motion.p
          className="text-xl text-gray-700 mb-8"
          variants={heroVariants}
          initial="hidden"
          animate="visible"
        >
          We provide cutting-edge technology solutions to empower your business.
        </motion.p>
        <motion.button
          className="bg-dci-blue text-white py-3 px-8 rounded-full hover:bg-dci-darkblue transition-colors duration-300"
          variants={heroVariants}
          initial="hidden"
          animate="visible"
        >
          Learn More
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;