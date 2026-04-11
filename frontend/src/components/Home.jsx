import React from 'react'
import NavBar from './shared/Navbar'
import HeroSection from './HeroSection'
import CategoryCarousel from './categoryCarousel'
import LatestJobs from './LatestJobs'
import Footer from './Footer'
import useGetAllJobs from '@/hooks/useGetAllJobs'

function Home() {
  useGetAllJobs()
  return (
    <div>
      <NavBar/>
      <HeroSection />
      <CategoryCarousel />
      <LatestJobs />
      <Footer />
    </div>
  )
}

export default Home
