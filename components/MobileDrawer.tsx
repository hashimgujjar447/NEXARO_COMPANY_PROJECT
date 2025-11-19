'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, Zap, BarChart3, Info, Mail, X, ChevronDown, ChevronRight } from 'lucide-react'

export default function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }){
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  
  const menuItems = [
    { label: 'Services', href: '/services', icon: Briefcase },
    { 
      label: 'Solutions', 
      icon: Zap, 
      submenu: [
        { label: 'Web Development', href: '/services/web-development' },
        { label: 'Custom Software', href: '/services/custom-software' },
        { label: 'UI/UX Design', href: '/services/ui-ux' },
      ]
    },
    { label: 'Case Studies', href: '/case-studies', icon: BarChart3 },
    { label: 'About Us', href: '/about-us', icon: Info },
    { label: 'Contact', href: '/contact-us', icon: Mail },
  ]
  
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          
          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 h-screen w-80 bg-secondary/95 backdrop-blur-xl border-l border-white/10 shadow-2xl"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-linear-to-br from-primary to-accent flex items-center justify-center font-bold text-white">
                    <span className="text-sm">NX</span>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Nexaro</div>
                    <div className="text-xs text-light">Menu</div>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X size={20} />
                </motion.button>
              </div>
              
              {/* Menu Items */}
              <nav className="flex-1 overflow-y-auto p-6">
                <div className="space-y-2">
                  {menuItems.map((item, i) => {
                    const Icon = item.icon
                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1, duration: 0.3 }}
                      >
                        {item.submenu ? (
                          <div>
                            <button
                              onClick={() => setSolutionsOpen(!solutionsOpen)}
                              className="w-full px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 font-semibold flex items-center justify-between transition-all group"
                            >
                              <div className="flex items-center gap-3">
                                <Icon size={20} className="group-hover:scale-110 transition-transform" />
                                <span>{item.label}</span>
                              </div>
                              <motion.div
                                animate={{ rotate: solutionsOpen ? 180 : 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <ChevronDown size={18} />
                              </motion.div>
                            </button>
                            
                            <AnimatePresence>
                              {solutionsOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="overflow-hidden"
                                >
                                  <div className="ml-4 mt-2 space-y-1 border-l-2 border-white/10 pl-4">
                                    {item.submenu.map((sub, idx) => (
                                      <motion.div
                                        key={sub.href}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05, duration: 0.2 }}
                                      >
                                        <Link
                                          href={sub.href}
                                          onClick={onClose}
                                          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-light hover:text-accent text-sm group"
                                        >
                                          <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                          {sub.label}
                                        </Link>
                                      </motion.div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ) : (
                          <Link
                            href={item.href!}
                            onClick={onClose}
                            className="flex px-4 py-3 rounded-lg hover:bg-white/10 transition-all font-semibold items-center gap-3 hover:text-accent group"
                          >
                            <Icon size={20} className="group-hover:scale-110 transition-transform" />
                            <span>{item.label}</span>
                          </Link>
                        )}
                      </motion.div>
                    )
                  })}
                </div>
              </nav>
              
              {/* Footer CTA */}
              <div className="p-6 border-t border-white/10">
                <Link href="/contact-us" onClick={onClose}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-6 py-3 rounded-lg bg-accent text-secondary font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all flex items-center justify-center gap-2"
                  >
                    Get Started
                    <ChevronRight size={18} />
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
