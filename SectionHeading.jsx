
import React from 'react'
import FadeInWhenVisible from '../animations/FadeInWhenVisible'

const SectionHeading = ({ 
  title, 
  subtitle, 
  centered = true,
  className = '',
  ...props 
}) => {
  return (
    <FadeInWhenVisible>
      <div className={`mb-12 ${centered ? 'text-center' : ''} ${className}`} {...props}>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
          {title}
        </h2>
        {subtitle && (
          <p className="text-gray-600 text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </FadeInWhenVisible>
  )
}

export default SectionHeading