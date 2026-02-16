
import React from 'react'
import { motion } from 'framer-motion'
import { FiSearch, FiTool, FiActivity } from 'react-icons/fi'
import FadeInWhenVisible from '../animations/FadeInWhenVisible'

const steps = [
  {
    icon: FiSearch,
    number: '01',
    title: 'Plan & Discover',
    description: 'Understand requirements, gather insights, and identify the best approach.'
  },
  {
    icon: FiTool,
    number: '02',
    title: 'Build & Integrate',
    description: 'We design and integrate features with clean architecture and great performance.'
  },
  {
    icon: FiActivity,
    number: '03',
    title: 'Deploy & Optimize',
    description: 'Monitor performance and deliver a smooth experience.'
  }
]

const Process = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto">
        <FadeInWhenVisible>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800">
            Simplify Your Operations
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            A structured workflow designed for efficiency and quality.
          </p>
        </FadeInWhenVisible>

        <div className="grid md:grid-cols-3 gap-8 relative">
         
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-primary-200 transform -translate-y-1/2"></div>
          
          {steps.map((step, index) => (
            <FadeInWhenVisible key={index} delay={index * 0.2}>
              <motion.div 
                className="text-center p-6 bg-white rounded-xl shadow-lg relative z-10"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <step.icon className="text-3xl text-primary-600" />
                </div>
                <div className="text-5xl font-bold text-primary-200 mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            </FadeInWhenVisible>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process