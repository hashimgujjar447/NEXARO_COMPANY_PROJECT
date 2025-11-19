'use client'
import React from 'react'
import { motion } from 'framer-motion'

type Props = {
  children: React.ReactNode
  variant?: 'primary' | 'outline'
  onClick?: () => void
}

export default function Button({ children, variant = 'primary', onClick }: Props){
  const base = 'px-6 py-3 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all'
  const styles = variant === 'primary'
    ? `${base} bg-accent text-secondary shadow-lg hover:shadow-xl hover:shadow-accent/30`
    : `${base} border-2 border-light text-white hover:bg-white/10`

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={styles}
      onClick={onClick}
    >
      {children}
    </motion.button>
  )
}

