'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function CTAPreFooter(){
  return (
    <section className="max-w-7xl mx-auto px-2 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-2xl bg-linear-to-r from-primary to-accent p-12 md:p-16 text-center"
      >
        <div className="relative z-10">
          <h2 className="h2 text-secondary mb-4">
            Ready to Build the Future?
          </h2>
          
          <p className="text-secondary/80 text-lg max-w-2xl mx-auto mb-8">
            Book a free consultation and let's discuss your next project. Transform your ideas into reality.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact-us">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-lg bg-secondary text-accent font-semibold hover:shadow-2xl transition-all"
              >
                Book Consultation 📅
              </motion.button>
            </Link>
            <Link href="/services">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-lg bg-white/20 backdrop-blur-sm text-secondary font-semibold hover:bg-white/30 transition-all"
              >
                View Services
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
