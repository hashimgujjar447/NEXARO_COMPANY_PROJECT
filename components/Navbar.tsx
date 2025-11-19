'use client'
import Link from 'next/link'
import React, { useState, useEffect } from 'react'
import MobileDrawer from './MobileDrawer'
import { motion } from 'framer-motion'
import { Menu, ChevronDown } from 'lucide-react'

export default function Navbar(){
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-secondary/98 backdrop-blur-xl shadow-xl shadow-black/20' : 'bg-secondary/95 backdrop-blur-lg'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
            className="relative w-11 h-11 rounded-xl bg-linear-to-br from-primary to-accent flex items-center justify-center font-bold text-white shadow-lg shadow-primary/30"
          >
            <span className="text-base">NX</span>
            <div className="absolute inset-0 rounded-xl bg-linear-to-br from-primary to-accent blur-lg opacity-50 -z-10" />
          </motion.div>
          <div>
            <div className="text-white font-bold text-base group-hover:text-accent transition-colors">Nexaro</div>
            <div className="text-xs text-light">Next‑Gen Tech Solutions</div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <Link href="/services" className="relative group">
            <span className="text-white hover:text-accent transition-colors font-medium">Services</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
          </Link>
          
          <div 
            className="relative group"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button className="relative text-white hover:text-accent transition-colors font-medium flex items-center gap-1">
              Solutions
              <motion.span
                animate={{ rotate: dropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown size={16} />
              </motion.span>
            </button>
            
            {/* Dropdown Menu */}
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{
                opacity: dropdownOpen ? 1 : 0,
                y: dropdownOpen ? 0 : 10,
                scale: dropdownOpen ? 1 : 0.95,
                display: dropdownOpen ? 'block' : 'none'
              }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 mt-3 w-64 bg-secondary/98 backdrop-blur-xl p-3 rounded-xl shadow-2xl border border-white/10"
            >
              <div className="space-y-1">
                <Link
                  href="/services/web-development"
                  className="block px-4 py-3 rounded-lg hover:bg-white/10 transition-all group"
                >
                  <div className="font-semibold group-hover:text-accent transition-colors">Web Development</div>
                  <div className="text-xs text-light mt-1">Modern & responsive websites</div>
                </Link>
                <Link
                  href="/services/custom-software"
                  className="block px-4 py-3 rounded-lg hover:bg-white/10 transition-all group"
                >
                  <div className="font-semibold group-hover:text-accent transition-colors">Custom Software</div>
                  <div className="text-xs text-light mt-1">Tailored solutions</div>
                </Link>
                <Link
                  href="/services/ui-ux"
                  className="block px-4 py-3 rounded-lg hover:bg-white/10 transition-all group"
                >
                  <div className="font-semibold group-hover:text-accent transition-colors">UI/UX Design</div>
                  <div className="text-xs text-light mt-1">Beautiful interfaces</div>
                </Link>
              </div>
            </motion.div>
          </div>
          
          <Link href="/case-studies" className="relative group">
            <span className="text-white hover:text-accent transition-colors font-medium">Case Studies</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
          </Link>
          
          <Link href="/about-us" className="relative group">
            <span className="text-white hover:text-accent transition-colors font-medium">About Us</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
          </Link>
          
          <Link href="/contact-us" className="relative group">
            <span className="text-white hover:text-accent transition-colors font-medium">Contact</span>
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
          </Link>
          
          <Link href="/contact-us">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(0, 229, 255, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 rounded-xl bg-accent text-secondary font-bold hover:shadow-lg hover:shadow-accent/30 transition-all relative overflow-hidden group"
            >
              <span className="relative z-10">Get Quote</span>
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 0.1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="lg:hidden w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
        >
          <Menu size={20} />
        </motion.button>
      </div>

      <MobileDrawer open={open} onClose={() => setOpen(false)} />
    </motion.header>
  )
}
