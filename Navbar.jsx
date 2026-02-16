import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';  

const Navbar = () => {
  return (
    <motion.nav 
      className="fixed w-full bg-white/90 backdrop-blur-sm z-50 border-b"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
      
        <Link to="/">
          <h1 className="text-2xl font-bold text-green-800 cursor-pointer hover:text-green-600 transition">
            Tirumala Agro
          </h1>
        </Link>
        
       
        <div className="hidden md:flex space-x-8">
          <Link to="/" className="hover:text-green-600 transition">
            Home
          </Link>
          <Link to="/products" className="hover:text-green-600 transition">
            Products
          </Link>
          <Link to="/about" className="hover:text-green-600 transition">
            About Us
          </Link>
          <Link to="/contact" className="hover:text-green-600 transition">
            Contact
          </Link>
          
          
          <Link to="/login">
            <button className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition">
              Login
            </button>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;