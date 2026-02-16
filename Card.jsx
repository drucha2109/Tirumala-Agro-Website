
import React from 'react'
import { motion } from 'framer-motion'

const Card = ({ 
  children, 
  hover = true,
  className = '',
  onClick,
  ...props 
}) => {
  const baseClasses = 'bg-white rounded-xl shadow-lg overflow-hidden'
  const hoverClasses = hover ? 'hover:shadow-xl transition duration-300' : ''
  
  const classes = [baseClasses, hoverClasses, className].join(' ')

  return (
    <motion.div 
      className={classes}
      onClick={onClick}
      whileHover={hover ? { y: -5 } : {}}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Card