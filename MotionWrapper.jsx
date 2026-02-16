
import React from 'react'
import { motion } from 'framer-motion'

const MotionWrapper = ({ 
  children, 
  animation = 'fadeIn',
  delay = 0,
  duration = 0.5,
  className = '',
  ...props 
}) => {
  const animations = {
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration, delay }
    },
    scaleIn: {
      initial: { scale: 0.8, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      transition: { duration, delay, type: "spring" }
    },
    slideInUp: {
      initial: { y: 50, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      transition: { duration, delay }
    },
    slideInDown: {
      initial: { y: -50, opacity: 0 },
      animate: { y: 0, opacity: 1 },
      transition: { duration, delay }
    },
    slideInLeft: {
      initial: { x: -50, opacity: 0 },
      animate: { x: 0, opacity: 1 },
      transition: { duration, delay }
    },
    slideInRight: {
      initial: { x: 50, opacity: 0 },
      animate: { x: 0, opacity: 1 },
      transition: { duration, delay }
    },
    rotateIn: {
      initial: { rotate: -180, opacity: 0 },
      animate: { rotate: 0, opacity: 1 },
      transition: { duration, delay, type: "spring" }
    },
    bounceIn: {
      initial: { scale: 0.3, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      transition: { 
        duration, 
        delay,
        type: "spring",
        bounce: 0.5
      }
    }
  }

  const selectedAnimation = animations[animation] || animations.fadeIn

  return (
    <motion.div
      initial={selectedAnimation.initial}
      animate={selectedAnimation.animate}
      transition={selectedAnimation.transition}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default MotionWrapper