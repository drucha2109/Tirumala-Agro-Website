
import React from 'react'
import Layout from '../components/layout/Layout'
import Hero from '../components/sections/Hero'
import WhyChooseUs from '../components/sections/WhyChooseUs'
import Process from '../components/sections/Process'
import FeaturedMachinery from '../components/sections/FeaturedMachinery'
import Testimonials from '../components/sections/Testimonials'
import CTA from '../components/sections/CTA'

const Home = () => {
  return (
    <Layout>
      <Hero />
      <WhyChooseUs />
      <Process />
      <FeaturedMachinery />
      <Testimonials />
      <CTA />
    </Layout>
  )
}

export default Home