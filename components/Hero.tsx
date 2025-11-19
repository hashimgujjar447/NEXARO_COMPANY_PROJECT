'use client'
import Button from './Button'
import { motion } from 'framer-motion'
import { Monitor, Smartphone, Palette, Zap } from 'lucide-react'

export default function Hero(){
  const features = [
    { icon: Monitor, label: 'Web Dev', color: 'from-blue-500 to-cyan-500' },
    { icon: Smartphone, label: 'Mobile', color: 'from-purple-500 to-pink-500' },
    { icon: Palette, label: 'Design', color: 'from-orange-500 to-red-500' },
    { icon: Zap, label: 'Fast', color: 'from-green-500 to-emerald-500' }
  ]
  
  return (
    <section className="relative max-w-7xl mx-auto py-20 px-2">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block mb-4 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-semibold"
          >
            🚀 Next-Generation Solutions
          </motion.div>
          
          <h1 className="h1 text-white leading-tight">
            Transform Your <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">Digital Future</span>
          </h1>
          
          <p className="p text-light mt-6 leading-relaxed">
            Professional. Innovative. Trustworthy. We design and build performant web apps, bespoke software, and delightful user experiences that drive real business results.
          </p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Button>Get a Free Quote</Button>
            <Button variant="outline">View Our Work</Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-8 flex items-center gap-6 text-sm text-light"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>200+ Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>50+ Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>99% Satisfaction</span>
            </div>
          </motion.div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Main Container */}
          <div className="relative">
            <div className="relative bg-linear-to-br from-primary/20 to-accent/20 rounded-3xl p-8 backdrop-blur-sm border border-white/10">
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, i) => {
                  const Icon = feature.icon
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 * i, duration: 0.5 }}
                      whileHover={{ scale: 1.05 }}
                      className="relative group cursor-pointer"
                    >
                      <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition-all border border-white/10 h-full flex flex-col items-center justify-center">
                        <div className={`absolute inset-0 bg-linear-to-br ${feature.color} opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity`} />
                        
                        <div className={`relative w-14 h-14 rounded-xl bg-linear-to-br ${feature.color} mb-3 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        
                        <div className="text-sm font-semibold relative z-10">
                          {feature.label}
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
          
          {/* Gradient orbs - static */}
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-linear-to-br from-accent/30 to-primary/30 blur-2xl" />
          <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-linear-to-br from-primary/30 to-accent/30 blur-2xl" />
        </motion.div>
      </div>
    </section>
  )
}
