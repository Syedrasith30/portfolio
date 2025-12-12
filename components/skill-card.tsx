"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

interface SkillCardProps {
  name: string
  icon: string
  description: string
  details: string
  index: number
  isSelected: boolean
  onClick: () => void
}

export function SkillCard({ name, icon, description, details, index, isSelected, onClick }: SkillCardProps) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30, rotateZ: -3 }}
        animate={{ opacity: 1, y: 0, rotateZ: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{
          scale: 1.05,
          rotateZ: 2,
          y: -10,
          transition: { duration: 0.2 },
        }}
        onClick={onClick}
        className="glass p-6 rounded-xl cursor-pointer group"
      >
        <div className="text-5xl mb-4 group-hover:animate-float">{icon}</div>
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
          {name}
        </h3>
        <p className="text-muted-foreground text-sm">{description}</p>
        <p className="text-xs text-primary mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Click to learn more
        </p>
      </motion.div>

      {/* Modal for skill details */}
      <AnimatePresence>
        {isSelected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={onClick}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="glass max-w-lg w-full p-8 rounded-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={onClick}
                className="absolute top-4 right-4 p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
              <div className="text-6xl mb-6">{icon}</div>
              <h3 className="text-2xl font-bold text-foreground mb-3">{name}</h3>
              <p className="text-muted-foreground mb-4">{description}</p>
              <div className="border-t border-border pt-4">
                <h4 className="text-sm font-semibold text-primary mb-2">Details</h4>
                <p className="text-foreground leading-relaxed">{details}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
