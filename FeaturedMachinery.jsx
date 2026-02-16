import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'

import tractorImg from '../../assets/images/tractor.jpg'
import harvesterImg from '../../assets/images/harvester.jpg'
import rotavatorImg from '../../assets/images/rotavator.jpg'

const machinery = [
  {
    id: 1,
    name: 'John Deere 5310',
    price: '₹800/hr',
    category: 'Tractor',
    image: tractorImg,
    specs: ['75 HP', '4WD', 'Power Steering'],
    availability: 'Available Now'
  },
  {
    id: 2,
    name: 'Paddy Harvester',
    price: '₹2500/hr',
    category: 'Harvester',
    image: harvesterImg,
    specs: ['4.5 ft cutting width', '60 HP', 'GPS enabled'],
    availability: 'Available Now'
  },
  {
    id: 3,
    name: 'Rotavator 6ft',
    price: '₹300/hr',
    category: 'Implements',
    image: rotavatorImg,
    specs: ['6 ft width', 'Heavy duty', 'Tractor mounted'],
    availability: 'Available Now'
  }
]

const FeaturedMachinery = () => {
  const [selectedId, setSelectedId] = useState(null)

  const selectedItem = machinery.find(
    (item) => item.id === selectedId
  )

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto grid md:grid-cols-3 gap-8">

        {machinery.map((item) => (
          <motion.div
            key={item.id}
            className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition cursor-pointer"
            whileHover={{ y: -10 }}
            onClick={() => setSelectedId(item.id)}
          >
            
            <div className="relative h-56 overflow-hidden group">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="absolute top-4 right-4 bg-green-500 text-white text-xs px-3 py-1 rounded-full">
                {item.availability}
              </div>
            </div>

           
            <div className="p-6">
              <p className="text-sm text-gray-500 mb-1">{item.category}</p>
              <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
              <p className="text-primary-600 font-bold text-lg">
                {item.price}
              </p>
            </div>
          </motion.div>
        ))}

       
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
            >
              <motion.div
                className="bg-white rounded-xl max-w-lg w-full p-6"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />

                <h3 className="text-2xl font-bold mb-2">
                  {selectedItem.name}
                </h3>

                <p className="text-primary-600 font-semibold mb-4">
                  {selectedItem.price}
                </p>

                <button
                  className="bg-primary-600 text-white px-4 py-2 rounded"
                  onClick={() => setSelectedId(null)}
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  )
}

export default FeaturedMachinery
