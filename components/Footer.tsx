'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Footer(){
  const [email, setEmail] = useState('')
  
  return (
    <footer className="bg-[#071028] text-white mt-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-linear-to-br from-primary to-accent flex items-center justify-center font-bold">
                NX
              </div>
              <div className="font-bold text-lg">Nexaro</div>
            </div>
            <p className="text-sm text-light leading-relaxed">
              Next‑Gen Tech Solutions — Building modern web apps, custom software, and exceptional UI/UX experiences.
            </p>
            <div className="flex gap-4 mt-6">
              {['LinkedIn', 'Twitter', 'GitHub'].map((social) => (
                <motion.a
                  key={social}
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  {social[0]}
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h5 className="font-semibold mb-4">Services</h5>
            <ul className="space-y-2 text-sm text-light">
              {['Web Development', 'Custom Software', 'Mobile Apps', 'UI/UX Design'].map((service) => (
                <li key={service}>
                  <Link href="/services" className="hover:text-accent transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
          
          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h5 className="font-semibold mb-4">Company</h5>
            <ul className="space-y-2 text-sm text-light">
              {[
                { label: 'About', href: '/about-us' },
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'Contact', href: '/contact-us' },
                { label: 'Careers', href: '#' }
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
          
          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h5 className="font-semibold mb-4">Newsletter</h5>
            <p className="text-sm text-light mb-4">Get product updates and insights delivered to your inbox.</p>
            <div className="flex gap-2">
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-accent focus:outline-none transition-colors text-sm"
                placeholder="Your email"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-lg bg-accent text-secondary font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all"
              >
                →
              </motion.button>
            </div>
          </motion.div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-light">
          <div>© 2025 Nexaro. All rights reserved.</div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-accent transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
