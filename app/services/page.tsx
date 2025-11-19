'use client'
import ServicesGrid from '../../components/ServicesGrid'
import { motion } from 'framer-motion'

export default function Services(){
  const benefits = [
    { title: 'Fast Delivery', desc: 'Quick turnaround times', icon: '⚡' },
    { title: 'Scalable Solutions', desc: 'Built to grow with you', icon: '📈' },
    { title: 'Expert Team', desc: '10+ years combined experience', icon: '🎯' },
    { title: '24/7 Support', desc: 'Always here to help', icon: '💬' }
  ]
  
  return (
    <div>
      <section className="max-w-7xl mx-auto px-2 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="h1 mb-4">Our <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">Services</span></h1>
          <p className="text-light text-lg max-w-2xl mx-auto">We craft high-quality digital products tailored to your business needs</p>
        </motion.div>
      </section>
      
      <ServicesGrid />
      
      <section className="max-w-7xl mx-auto px-2 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="h2 text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-center hover:scale-105"
              >
                <div className="text-4xl mb-3">{benefit.icon}</div>
                <h3 className="font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-light">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  )
}
