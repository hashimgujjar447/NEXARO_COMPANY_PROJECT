'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Contact(){
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  
  const contactInfo = [
    { icon: '📧', label: 'Email', value: 'hello@nexaro.com' },
    { icon: '📞', label: 'Phone', value: '+1 (555) 123-4567' },
    { icon: '📍', label: 'Location', value: 'San Francisco, CA' }
  ]
  
  return (
    <div className="max-w-7xl mx-auto px-2 py-16">
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="h1 mb-4">Get in <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">Touch</span></h1>
        <p className="text-light text-lg max-w-2xl mx-auto">Start a project with us — fill this form and we'll get back within 48 hours</p>
      </motion.section>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Your Name</label>
              <input 
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-4 rounded-lg bg-white/5 border border-white/10 focus:border-accent focus:outline-none transition-colors"
                placeholder="John Doe"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <input 
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full p-4 rounded-lg bg-white/5 border border-white/10 focus:border-accent focus:outline-none transition-colors"
                placeholder="john@example.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Tell us about your project</label>
              <textarea 
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full p-4 rounded-lg bg-white/5 border border-white/10 focus:border-accent focus:outline-none transition-colors min-h-[150px]"
                placeholder="I need help with..."
              />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full px-6 py-4 rounded-lg bg-accent text-secondary font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all"
            >
              Send Message 🚀
            </motion.button>
          </form>
        </motion.div>
        
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-8"
        >
          <div className="p-8 rounded-2xl bg-linear-to-br from-primary/10 to-accent/10 border border-white/10">
            <h3 className="h2 mb-6">Contact Information</h3>
            <div className="space-y-6">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
                >
                  <div className="text-3xl">{info.icon}</div>
                  <div>
                    <div className="text-sm text-light mb-1">{info.label}</div>
                    <div className="font-semibold">{info.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="font-semibold text-lg mb-4">Business Hours</h3>
            <div className="space-y-2 text-sm text-light">
              <div className="flex justify-between">
                <span>Monday - Friday</span>
                <span className="font-semibold">9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="font-semibold">10:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="font-semibold">Closed</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
