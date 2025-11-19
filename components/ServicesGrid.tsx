'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function ServicesGrid(){
  const services = [
    { title: 'Web Development', slug: 'web-development', desc: 'Modern, fast websites & apps', icon: '💻', color: 'from-blue-500 to-cyan-500' },
    { title: 'Custom Software', slug: 'custom-software', desc: 'Bespoke backend & systems', icon: '⚙️', color: 'from-purple-500 to-pink-500' },
    { title: 'Mobile Apps', slug: 'mobile-apps', desc: 'iOS & Android experiences', icon: '📱', color: 'from-green-500 to-emerald-500' },
    { title: 'UI/UX Design', slug: 'ui-ux', desc: 'Human-centred design', icon: '🎨', color: 'from-orange-500 to-red-500' }
  ]
  
  return (
    <section className="max-w-7xl mx-auto px-2 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="h2 text-white">Our Services</h2>
        <p className="text-light mt-3 max-w-2xl mx-auto">Comprehensive solutions to transform your digital presence</p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <Link href={`/services/${s.slug}`} className="group block">
              <div className="relative p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-white/20 h-full hover:scale-105 hover:shadow-2xl hover:shadow-primary/20">
                <div className={`w-14 h-14 rounded-lg bg-linear-to-br ${s.color} mb-4 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300`}>
                  {s.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-accent transition-colors">{s.title}</h3>
                <p className="text-sm text-light">{s.desc}</p>
                <div className="mt-4 flex items-center text-accent text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
