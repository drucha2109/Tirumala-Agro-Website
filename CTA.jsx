
import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import FadeInWhenVisible from '../animations/FadeInWhenVisible'

const CTA = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-primary-800 via-primary-700 to-primary-600 text-white relative overflow-hidden">
     
      <motion.div 
        className="absolute inset-0 opacity-10"
        animate={{ 
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{ 
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          backgroundImage: 'radial-gradient(circle at 30% 50%, white 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      />
      
     
      <motion.div 
        className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full"
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
          y: [0, -20, 0]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      <motion.div 
        className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full"
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, -40, 0],
          y: [0, 30, 0]
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      <div className="container mx-auto text-center relative z-10">
        <FadeInWhenVisible>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-3xl mx-auto">
            Ready to Modernize Your Harvest?
          </h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Join the network of progressive farmers. Rent top-tier machinery now and increase your farm's productivity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products">
              <motion.button 
                className="bg-white text-primary-700 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg flex items-center justify-center mx-auto sm:mx-0"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started Now
                <FiArrowRight className="ml-2" />
              </motion.button>
            </Link>
            
            <Link to="/contact">
              <motion.button 
                className="border-2 border-white text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary-700 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Talk to an Expert
              </motion.button>
            </Link>
          </div>

          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto">
            {[
              '24/7 Support',
              'Quality Assured',
              'Best Prices',
              'Fast Delivery'
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <div className="text-sm font-semibold text-primary-100">{item}</div>
              </motion.div>
            ))}
          </div>
        </FadeInWhenVisible>
      </div>
    </section>
  )
}

export default CTA