"use client"

import { motion } from "framer-motion"

interface SectionHeaderProps {
  title: string
  subtitle: string
}

export function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      className="text-center mb-16"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{title}</h1>
      <p className="text-lg text-primary font-mono text-glow">{subtitle}</p>
    </motion.div>
  )
}
