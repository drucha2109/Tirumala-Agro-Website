
import React from 'react'
import { motion } from 'framer-motion'
import { FiCheckCircle, FiClock, FiHeadphones } from 'react-icons/fi'
import FadeInWhenVisible from '../animations/FadeInWhenVisible'

const features = [
  {
    icon: FiCheckCircle,
    title: 'Premium Quality Assurance',
    description: 'Every machine is inspected before delivery to ensure zero downtime.',
    color: 'text-green-600',
    bgColor: 'bg-green-100'
  },
  {
    icon: FiClock,
    title: 'Flexible Rental Terms',
    description: 'Hourly, daily, and seasonal rentals for your budget.',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100'
  },
  {
    icon: FiHeadphones,
    title: 'Expert Operational Support',
    description: 'Get on-field guidance and 24/7 support from certified experts.',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100'
  }
]

const WhyChooseUs = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <FadeInWhenVisible>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800">
            Why Industry Leaders Choose Us
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Technology + Reliability = Better Farming Output
          </p>
        </FadeInWhenVisible>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FadeInWhenVisible key={index} delay={index * 0.2}>
              <motion.div 
                className="p-8 border border-gray-200 rounded-xl hover:shadow-xl transition-all duration-300 bg-white group"
                whileHover={{ y: -5 }}
              >
                <div className={`${feature.bgColor} w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`${feature.color} text-3xl`} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs