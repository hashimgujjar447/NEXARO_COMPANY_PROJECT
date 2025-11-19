'use client'
import { motion } from 'framer-motion'

export default function ValueProps(){
  const items = [
    { title: 'Reliable Delivery', desc: 'On-time, on-budget projects.', icon: '✅' },
    { title: 'Modern Tech', desc: 'Next.js, TypeScript, Cloud-native.', icon: '🚀' },
    { title: 'Design‑led', desc: 'Research-driven UX & polished UI.', icon: '✨' }
  ]
  
  return (
    <section className="max-w-7xl mx-auto px-2 py-16">
      <div className="relative rounded-2xl bg-linear-to-r from-primary/10 to-accent/10 border border-white/10 p-8 backdrop-blur-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((i, idx) => (
            <motion.div
              key={i.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="text-center p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-all hover:scale-105"
            >
              <div className="text-4xl mb-3">{i.icon}</div>
              <h4 className="font-semibold text-lg mb-2">{i.title}</h4>
              <p className="text-sm text-light">{i.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
