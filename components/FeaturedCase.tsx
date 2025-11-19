'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function FeaturedCase(){
  return (
    <section className="max-w-7xl mx-auto px-2 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-linear-to-br from-primary/20 to-accent/20 rounded-2xl p-8 md:p-12 border border-white/10">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-4">
                🏆 Featured Case Study
              </span>
              <h3 className="h2 mb-4">E‑Commerce Replatform</h3>
              <p className="text-light leading-relaxed mb-4">
                Modernized platform for global retailer — 45% increase in speed and 32% uplift in conversions.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 rounded-full bg-white/10 text-sm">Next.js</span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-sm">TypeScript</span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-sm">Headless CMS</span>
              </div>
              <Link href="/case-studies">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 rounded-lg bg-accent text-secondary font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all"
                >
                  Read Case Study →
                </motion.button>
              </Link>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-xl bg-white/5 backdrop-blur-sm p-8 border border-white/10">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span className="text-sm">Page Load Speed</span>
                  <span className="text-accent font-bold">+45%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span className="text-sm">Conversions</span>
                  <span className="text-accent font-bold">+32%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span className="text-sm">User Satisfaction</span>
                  <span className="text-accent font-bold">98%</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
