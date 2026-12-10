import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import Projects from '../components/Projects'
import Testimonials from '../components/Testimonials'
import BlogTeaser from '../components/BlogTeaser'
import Skills from '../components/Skills'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import Scene3D from '../components/Scene3D'
import { Aurora, ScrollProgress } from '../components/Aurora'
import Marquee from '../components/Marquee'
import { trackView } from '../lib/site'

export default function Home() {
  useEffect(() => {
    trackView()
    if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 50)
  }, [])
  return (
    <>
      <Aurora /><Scene3D /><ScrollProgress />
      <Navbar />
      <div className="relative z-10"><Hero /></div>
      <main className="relative z-10"><Marquee /><About /><Services /><Projects /><Testimonials /><BlogTeaser /><Skills /><Contact /></main>
      <div className="relative z-10"><Footer /></div>
    </>
  )
}
