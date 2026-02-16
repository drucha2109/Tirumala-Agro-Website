
import React from 'react'
import Layout from '../components/layout/Layout'
import { motion } from 'framer-motion'
import { FiUsers, FiAward, FiClock, FiMapPin } from 'react-icons/fi'
import FadeInWhenVisible from '../components/animations/FadeInWhenVisible'
import hero from '../assets/images/hero-bg.jpg'
import member1 from '../assets/images/team1.jpg'
import member2 from '../assets/images/team2.jpg'
import member3 from '../assets/images/team3.jpg'


const AboutUs = () => {
  const stats = [
    { icon: FiUsers, label: 'Happy Farmers', value: '500+' },
    { icon: FiAward, label: 'Years Experience', value: '10+' },
    { icon: FiClock, label: '24/7 Support', value: 'Always' },
    { icon: FiMapPin, label: 'Locations', value: '5+' }
  ]

  return (
    <Layout>
      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto">
          
          <section className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Tirumala Agro</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Empowering farmers with modern agricultural machinery since 2015
            </p>
          </section>

          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <FadeInWhenVisible key={index} delay={index * 0.1}>
                <div className="text-center">
                  <stat.icon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-primary-600">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              </FadeInWhenVisible>
            ))}
          </div>

          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <FadeInWhenVisible direction="left">
              <div>
                <h2 className="text-3xl font-bold mb-4">Our Story</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Founded in 2015, Tirumala Agro started with a simple mission: to make modern agricultural machinery accessible to every farmer. What began as a small rental service in Guntur has now grown into a trusted name across Andhra Pradesh.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  We understand the challenges farmers face and work tirelessly to provide reliable, well-maintained equipment that helps increase productivity and reduce manual labor.
                </p>
              </div>
            </FadeInWhenVisible>
            
            <FadeInWhenVisible direction="right">
              <div className="bg-primary-100 h-80 rounded-xl flex items-center justify-center">
              <img 
      src={hero} 
      alt="Company" 
      className="h-full w-full object-cover rounded-xl"
    />
              </div>
            </FadeInWhenVisible>
          </div>

          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <FadeInWhenVisible>
              <div className="bg-primary-50 p-8 rounded-xl">
                <h3 className="text-2xl font-bold mb-4 text-primary-700">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To empower farmers with access to high-quality agricultural machinery, enabling them to maximize their harvest and improve their livelihoods.
                </p>
              </div>
            </FadeInWhenVisible>
            
            <FadeInWhenVisible delay={0.2}>
              <div className="bg-secondary-50 p-8 rounded-xl">
                <h3 className="text-2xl font-bold mb-4 text-secondary-700">Our Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  To become India's most trusted agricultural machinery rental platform, transforming traditional farming into modern, efficient agriculture.
                </p>
              </div>
            </FadeInWhenVisible>
          </div>

          
<section>
  <h2 className="text-3xl font-bold text-center mb-12">
    Our Leadership Team
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    {/* Member 1 */}
    <FadeInWhenVisible delay={0.1}>
      <div className="text-center bg-white p-6 rounded-xl shadow hover:shadow-2xl transition duration-300">
        
        <div className="w-40 h-40 mx-auto mb-4 overflow-hidden rounded-full border-4 border-primary-200">
          <img
            src={member1}
            alt="Team Member 1"
            className="w-full h-full object-cover hover:scale-110 transition duration-300"
          />
        </div>

        <h3 className="text-xl font-semibold">Ravi Kumar</h3>
        <p className="text-gray-600">Founder & CEO</p>
      </div>
    </FadeInWhenVisible>

    <FadeInWhenVisible delay={0.2}>
      <div className="text-center bg-white p-6 rounded-xl shadow hover:shadow-2xl transition duration-300">
        
        <div className="w-40 h-40 mx-auto mb-4 overflow-hidden rounded-full border-4 border-primary-200">
          <img
            src={member2}
            alt="Team Member 2"
            className="w-full h-full object-cover hover:scale-110 transition duration-300"
          />
        </div>

        <h3 className="text-xl font-semibold">Anita Reddy</h3>
        <p className="text-gray-600">Operations Head</p>
      </div>
    </FadeInWhenVisible>

    
    <FadeInWhenVisible delay={0.3}>
      <div className="text-center bg-white p-6 rounded-xl shadow hover:shadow-2xl transition duration-300">
        
        <div className="w-40 h-40 mx-auto mb-4 overflow-hidden rounded-full border-4 border-primary-200">
          <img
            src={member3}
            alt="Team Member 3"
            className="w-full h-full object-cover hover:scale-110 transition duration-300"
          />
        </div>

        <h3 className="text-xl font-semibold">Suresh Patel</h3>
        <p className="text-gray-600">Technical Director</p>
      </div>
    </FadeInWhenVisible>

  </div>
</section>

        </div>
      </div>
    </Layout>
  )
}

export default AboutUs