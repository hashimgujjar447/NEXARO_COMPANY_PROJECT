'use client'
import { motion } from 'framer-motion'

export default function About(){
  const team = [
    { name: 'Sarah Chen', role: 'CEO & Founder', icon: '👩‍💼' },
    { name: 'Michael Roberts', role: 'CTO', icon: '👨‍💻' },
    { name: 'Emily Davis', role: 'Lead Designer', icon: '👩‍🎨' },
    { name: 'James Wilson', role: 'Engineering Lead', icon: '👨‍🔧' }
  ]
  
  const stats = [
    { value: '200+', label: 'Projects Completed' },
    { value: '50+', label: 'Happy Clients' },
    { value: '15+', label: 'Team Members' },
    { value: '5+', label: 'Years Experience' }
  ]
  
  return (
    <div className="max-w-7xl mx-auto px-2 py-16">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h1 className="h1 mb-6">About <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">Nexaro</span></h1>
        <p className="text-light text-lg max-w-3xl mx-auto leading-relaxed">
          We are a team of passionate engineers and designers building modern digital products that make a difference. Founded in 2020, we've helped businesses transform their digital presence.
        </p>
      </motion.section>
      
      {/* Stats */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-20"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
            >
              <div className="text-4xl font-bold text-accent mb-2">{stat.value}</div>
              <div className="text-sm text-light">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>
      
      {/* Mission */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-20 p-8 md:p-12 rounded-2xl bg-linear-to-br from-primary/10 to-accent/10 border border-white/10"
      >
        <h2 className="h2 mb-6 text-center">Our Mission</h2>
        <p className="text-light text-center max-w-3xl mx-auto leading-relaxed">
          To empower businesses with cutting-edge technology solutions that drive growth, efficiency, and innovation. We believe in creating digital experiences that are not just functional, but delightful.
        </p>
      </motion.section>
      
      {/* Team */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="h2 mb-12 text-center">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all hover:scale-105 text-center"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center text-4xl">
                {member.icon}
              </div>
              <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
              <p className="text-sm text-light">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  )
}
