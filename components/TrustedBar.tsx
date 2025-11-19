'use client'
import { motion } from 'framer-motion'

export default function TrustedBar(){
  const companies = ['TechCorp', 'InnovateLabs', 'GlobalSoft', 'CloudNine', 'DataFlow']
  
  return (
    <div className="bg-primary py-8 border-y border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-2 mb-6">
        <div className="text-center">
          <span className="text-white text-sm uppercase tracking-wider">Trusted by Industry Leaders</span>
        </div>
      </div>
      
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-8 whitespace-nowrap"
          animate={{
            x: ['0%', '-50%']
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 20,
              ease: 'linear'
            }
          }}
        >
          {[...companies, ...companies].map((company, i) => (
            <div
              key={i}
              className="px-8 py-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 min-w-[150px] text-center inline-block"
            >
              <div className="font-semibold text-sm text-white">{company}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
