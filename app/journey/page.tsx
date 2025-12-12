"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, ChevronDown, ChevronUp, GraduationCap, Briefcase, Award } from "lucide-react"
import { journey } from "@/lib/data"
import { SectionHeader } from "@/components/section-header"
import { TimelineItem } from "@/components/timeline-item"
import { Button } from "@/components/ui/button"

const typeIcons = {
  education: GraduationCap,
  experience: Briefcase,
  workshop: Award,
}

function MobileJourneyCard({ item, index }: { item: (typeof journey)[0]; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const Icon = typeIcons[item.type as keyof typeof typeIcons]

  const getButtonText = () => {
    if (item.type === "education") return "View Certificate"
    if (item.type === "workshop") return "View Certificate"
    return "View Experience Proof"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass p-6 rounded-xl cursor-pointer"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="text-sm text-primary font-mono">{item.period}</span>
        <div className="ml-auto">
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </div>
      </div>
      <h3 className="text-lg font-bold text-foreground mb-1">{item.title}</h3>
      <p className="text-muted-foreground text-sm mb-3">{item.organization}</p>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-muted-foreground text-sm mb-4">{item.description}</p>
            {item.proofLink && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                onClick={(e) => e.stopPropagation()}
              >
                <a href={item.proofLink} target="_blank" rel="noopener noreferrer">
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
  )
}

export default function JourneyPage() {
  return (
    <div className="min-h-screen py-20 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader title="My Journey" subtitle="Education & Professional Experience" />

        {/* Desktop Timeline */}
        <div className="max-w-4xl mx-auto relative hidden md:block">
          {/* Timeline line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-border" />

          {journey.map((item, index) => (
            <TimelineItem
              key={item.id}
              title={item.title}
              organization={item.organization}
              period={item.period}
              type={item.type as "education" | "experience" | "workshop"}
              description={item.description}
              proofLink={item.proofLink}
              index={index}
              isLeft={index % 2 === 0}
            />
          ))}
        </div>

        {/* Mobile view - clickable cards */}
        <div className="md:hidden space-y-6 max-w-md mx-auto">
          {journey.map((item, index) => (
            <MobileJourneyCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}
