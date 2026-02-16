
import React, { useState } from 'react'
import Layout from '../components/layout/Layout'
import { motion } from 'framer-motion'
import { FiSearch, FiFilter } from 'react-icons/fi'
import FadeInWhenVisible from '../components/animations/FadeInWhenVisible'

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  
  const categories = ['all', 'tractors', 'harvesters', 'implements', 'sprayers']
  
  const products = [
    
  ]

  return (
    <Layout>
      <div className="pt-24 pb-16 px-4 bg-gray-50 min-h-screen">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8">Our Products</h1>
          
          
          <div className="mb-12 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search equipment..."
                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <FiFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <select
                className="pl-10 pr-8 py-3 border rounded-lg appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
           
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Products