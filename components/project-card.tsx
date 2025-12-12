"use client"

import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Github, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ProjectCardProps {
  title: string
  shortDescription: string
  longDescription: string
  tech: string[]
  github: string
  index: number
  isSelected: boolean
  onClick: () => void
}

export function ProjectCard({
  title,
  shortDescription,
  longDescription,
  tech,
  github,
  index,
  isSelected,
  onClick,
}: ProjectCardProps) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.15 }}
        whileHover={{
          scale: 1.02,
          y: -10,
          transition: { duration: 0.2 },
        }}
        onClick={onClick}
        className="glass p-8 rounded-xl border border-border group cursor-pointer"
      >
        <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        <p className="text-muted-foreground mb-6 leading-relaxed">{shortDescription}</p>
        <div className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <span key={t} className="bg-secondary text-primary text-xs font-semibold px-3 py-1.5 rounded-full">
              {t}
            </span>
          ))}
        </div>
        <p className="text-xs text-primary mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Click to view details
        </p>
      </motion.div>

      {/* Modal for project details */}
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
              className="glass max-w-2xl w-full p-8 rounded-2xl relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={onClick}
                className="absolute top-4 right-4 p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
              <h3 className="text-2xl font-bold text-foreground mb-4">{title}</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {tech.map((t) => (
                  <span key={t} className="bg-secondary text-primary text-xs font-semibold px-3 py-1.5 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
              <div className="border-t border-border pt-4 mb-6">
                <h4 className="text-sm font-semibold text-primary mb-2">Project Details</h4>
                <p className="text-foreground leading-relaxed">{longDescription}</p>
              </div>
              <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                <a href={github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  View on GitHub
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
