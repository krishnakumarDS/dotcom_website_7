import React from 'react';
import { motion } from 'framer-motion';

const AboutUs = () => {
  const aboutVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
  };

  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <motion.div
          className="md:order-2"
          variants={aboutVariants}
          initial="hidden"
          animate="visible"
        >
          <img
            src="https://images.unsplash.com/photo-1519389950473-47a0b9d378bf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1470&q=80"
            alt="About Us"
            className="rounded-lg shadow-md"
          />
        </motion.div>
        <motion.div
          className="md:order-1"
          variants={aboutVariants}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-3xl font-bold text-dci-darkblue mb-4">About Dot Com Infoway</h2>
          <p className="text-gray-700">
            Dot Com Infoway is a leading technology company providing innovative solutions to businesses worldwide.
            With a focus on quality and customer satisfaction, we deliver cutting-edge services in web development,
            digital marketing, and more.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;