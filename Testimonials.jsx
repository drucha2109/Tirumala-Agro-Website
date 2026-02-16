import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi'

import farmer1 from '../../assets/images/farmer1.jpg'
import farmer2 from '../../assets/images/farmer2.jpg'
import farmer3 from '../../assets/images/farmer4.jpg'

const testimonials = [
  {
    id: 1,
    name: 'Ramakrishna Reddy',
    role: 'Farmer, Guntur',
    quote:
      "Tirumala Agro's service is impeccable. The harvester was in excellent condition and saved me significant time.",
    rating: 5,
    image: farmer1,
    location: 'Guntur'
  },
  {
    id: 2,
    name: 'Suresh Babu',
    role: 'Organic Cultivator',
    quote:
      'Professional team and reasonable rates. I rely on their tractors for all my seasonal plowing needs.',
    rating: 5,
    image: farmer2,
    location: 'Vijayawada'
  },
  {
    id: 3,
    name: 'Lakshmi Devi',
    role: 'Rice Farmer',
    quote:
      'The paddy harvester saved us weeks of manual labor. Excellent service and support team.',
    rating: 5,
    image: farmer3,
    location: 'Tenali'
  }
]

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    )
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-primary-50 to-white">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800">
          Trusted by Farmers Across the Region
        </h2>

        <p className="text-center text-gray-600 mb-12 text-lg">
          Hear real stories from farmers who use our services.
        </p>

        <div className="max-w-4xl mx-auto relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary-100 flex-shrink-0">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>

              
                <div className="flex-1 text-center md:text-left">
                  
                  <div className="flex justify-center md:justify-start mb-4">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        className={`w-5 h-5 ${
                          i < testimonials[currentIndex].rating
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                 
                  <p className="text-xl text-gray-700 mb-6 italic leading-relaxed">
                    "{testimonials[currentIndex].quote}"
                  </p>

                
                  <div>
                    <h4 className="text-xl font-semibold text-gray-800">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-gray-500">
                      {testimonials[currentIndex].role} •{' '}
                      {testimonials[currentIndex].location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition"
          >
            <FiChevronLeft className="w-6 h-6 text-primary-600" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition"
          >
            <FiChevronRight className="w-6 h-6 text-primary-600" />
          </button>

          
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-primary-600 w-6'
                    : 'bg-gray-300 w-3'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
