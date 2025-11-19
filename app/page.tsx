import dynamic from 'next/dynamic'
import Hero from '../components/Hero'

// Lazy load components that are below the fold
const TrustedBar = dynamic(() => import('../components/TrustedBar'), { ssr: true })
const ServicesGrid = dynamic(() => import('../components/ServicesGrid'), { ssr: true })
const ValueProps = dynamic(() => import('../components/ValueProps'), { ssr: true })
const FeaturedCase = dynamic(() => import('../components/FeaturedCase'), { ssr: true })
const CTAPreFooter = dynamic(() => import('../components/CTAPreFooter'), { ssr: true })

export default function Home(){
  return (
    <>
      <Hero />
      <TrustedBar />
      <ServicesGrid />
      <ValueProps />
      <FeaturedCase />
      <CTAPreFooter />
    </>
  )
}
