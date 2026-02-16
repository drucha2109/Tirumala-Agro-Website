
import React, { useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const SlideInWhenVisible = ({ 
  children, 
  delay = 0, 
  direction = 'left',
  className = ''
}) => {
  const controls = useAnimation()
  const [ref, inView] = useInView({ 
    triggerOnce: true, 
    threshold: 0.1 
  })

  const getVariants = () => {
    const distance = 100
    switch(direction) {
      case 'left':
        return { 
          hidden: { x: -distance, opacity: 0 }, 
          visible: { x: 0, opacity: 1 } 
        }
      case 'right':
        return { 
          hidden: { x: distance, opacity: 0 }, 
          visible: { x: 0, opacity: 1 } 
        }
      case 'top':
        return { 
          hidden: { y: -distance, opacity: 0 }, 
          visible: { y: 0, opacity: 1 } 
        }
      case 'bottom':
        return { 
          hidden: { y: distance, opacity: 0 }, 
          visible: { y: 0, opacity: 1 } 
        }
      default:
        return { 
          hidden: { x: -distance, opacity: 0 }, 
          visible: { x: 0, opacity: 1 } 
        }
    }
  }

  useEffect(() => {
    if (inView) {
      controls.start('visible')
    }
  }, [controls, inView])

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      transition={{ 
        duration: 0.5, 
        delay,
        type: "spring",
        stiffness: 100,
        damping: 20
      }}
      variants={getVariants()}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default SlideInWhenVisible