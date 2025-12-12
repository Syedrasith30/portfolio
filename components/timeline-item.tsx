"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, GraduationCap, Briefcase, Award, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"

interface TimelineItemProps {
  title: string
  organization: string
  period: string
  type: "education" | "experience" | "workshop"
  description: string
  proofLink?: string
  index: number
  isLeft: boolean
}

const typeIcons = {
  education: GraduationCap,
  experience: Briefcase,
  workshop: Award,
}

export function TimelineItem({
  title,
  organization,
  period,
  type,
  description,
  proofLink,
  index,
  isLeft,
}: TimelineItemProps) {
  const Icon = typeIcons[type]
  const [isExpanded, setIsExpanded] = useState(false)

  const getButtonText = () => {
    if (type === "education") return "View Certificate"
    if (type === "workshop") return "View Certificate"
    return "View Experience Proof"
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`hidden md:flex items-start gap-8 mb-12 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
    >
      <div className={`flex-1 ${isLeft ? "text-right" : "text-left"}`}>
        <motion.div
          className="glass p-6 rounded-xl inline-block max-w-md cursor-pointer"
          whileHover={{ scale: 1.02, y: -5 }}
          transition={{ duration: 0.2 }}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-primary font-mono">{period}</span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            )}
          </div>
          <h3 className="text-xl font-bold text-foreground mb-1">{title}</h3>
          <p className="text-muted-foreground mb-3">{organization}</p>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="text-muted-foreground text-sm mb-4">{description}</p>
                {proofLink && (
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a href={proofLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      {getButtonText()}
                    </a>
                  </Button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {!isExpanded && <p className="text-xs text-muted-foreground mt-2">Click to view details</p>}
        </motion.div>
      </div>

      {/* Timeline dot */}
      <div className="relative flex items-center justify-center">
        <motion.div
          className="w-12 h-12 rounded-full bg-primary flex items-center justify-center z-10"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
        >
          <Icon className="w-6 h-6 text-primary-foreground" />
        </motion.div>
        <div className="absolute top-12 w-0.5 h-16 bg-border" />
      </div>

      <div className="flex-1" />
    </motion.div>
  )
}
