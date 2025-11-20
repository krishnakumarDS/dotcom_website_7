import React, { useRef, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Services = () => {
  const services = [
    { id: 1, name: 'Web Development', description: 'Custom web solutions for your business needs.', icon: '🌐' },
    { id: 2, name: 'Digital Marketing', description: 'Boost your online presence with our marketing strategies.', icon: '📈' },
    { id: 3, name: 'App Development', description: 'Mobile app development for iOS and Android.', icon: '📱' },
    { id: 4, name: 'AI Services', description: 'Harness the power of artificial intelligence.', icon: '🤖' },
    { id: 5, name: 'Cloud Solutions', description: 'Secure and scalable cloud infrastructure.', icon: '☁️' },
    { id: 6, name: 'Data Analytics', description: 'Gain insights from your data with our analytics services.', icon: '📊' },
  ];

  const containerRef = useRef(null);
    const { ref, inView } = useInView({ threshold: 0.2 });
    const animation = useAnimation();

    useEffect(() => {
        if (inView) {
            animation.start({
                x: 0,
                transition: {
                    type: 'spring',
                    duration: 1,
                    bounce: 0.3,
                },
            });
        }

        if (!inView) {
            animation.start({ x: '100vw' });
        }
    }, [inView, animation]);


  return (
      <section id="services" className="py-16 bg-dci-lightblue">
          <div className="container mx-auto px-6">
              <h2 className="text-3xl font-bold text-dci-darkblue mb-8 text-center">Our Services</h2>
              <div className="overflow-x-auto whitespace-nowrap">
                  <motion.div
                      ref={ref}
                      className="flex space-x-6"
                      style={{ x: 0 }}
                      animate={animation}
                  >
                      {services.map((service) => (
                          <motion.div
                              key={service.id}
                              className="bg-white rounded-lg shadow-md p-6 w-80 flex-shrink-0"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.2 }}
                          >
                              <div className="text-2xl text-dci-blue mb-2">{service.icon}</div>
                              <h3 className="text-xl font-semibold text-dci-darkblue mb-2">{service.name}</h3>
                              <p className="text-gray-700">{service.description}</p>
                          </motion.div>
                      ))}
                  </motion.div>
              </div>
          </div>
      </section>
  );
};

export default Services;