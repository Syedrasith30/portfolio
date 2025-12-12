"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, BookOpen } from "lucide-react"

interface FoundationalCardProps {
  name: string
  description: string
  index: number
  isSelected: boolean
  onClick: () => void
}

export function FoundationalCard({ name, description, index, isSelected, onClick }: FoundationalCardProps) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
        whileHover={{ scale: 1.05, y: -5 }}
        onClick={onClick}
        className="glass p-6 rounded-xl cursor-pointer group text-left w-full sm:w-auto"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">{name}</h4>
        </div>
        <p className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Click to learn more
        </p>
      </motion.div>

      {/* Modal for foundational knowledge details */}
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
              className="glass max-w-md w-full p-8 rounded-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={onClick}
                className="absolute top-4 right-4 p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{name}</h3>
              </div>
              <div className="border-t border-border pt-4">
                <h4 className="text-sm font-semibold text-primary mb-2">Description</h4>
                <p className="text-foreground leading-relaxed">{description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
