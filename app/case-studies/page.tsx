'use client'
import CaseStudyCard from '../../components/CaseStudyCard'
import { motion } from 'framer-motion'

export default function CaseStudies(){
  const cases = [
    { 
      title: 'E‑commerce Replatform', 
      summary: '45% faster, 32% conversion uplift',
      tags: ['Next.js', 'React', 'TypeScript'],
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      title: 'Enterprise CRM', 
      summary: 'Custom workflows & automation',
      tags: ['Node.js', 'PostgreSQL', 'AWS'],
      color: 'from-purple-500 to-pink-500'
    },
    { 
      title: 'Healthcare Portal', 
      summary: 'Secure patient management system',
      tags: ['React', 'Firebase', 'HIPAA'],
      color: 'from-green-500 to-emerald-500'
    },
    { 
      title: 'FinTech Dashboard', 
      summary: 'Real-time analytics & reporting',
      tags: ['Vue.js', 'D3.js', 'Python'],
      color: 'from-orange-500 to-red-500'
    }
  ]
  
  return (
    <div className="max-w-7xl mx-auto px-2 py-16">
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="h1 mb-4">Case <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">Studies</span></h1>
        <p className="text-light text-lg max-w-2xl mx-auto">Explore our successful projects and see how we've helped businesses transform</p>
      </motion.section>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {cases.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <CaseStudyCard {...c} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
