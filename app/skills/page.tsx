"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { skills, foundationalKnowledge } from "@/lib/data"
import { SectionHeader } from "@/components/section-header"
import { SkillCard } from "@/components/skill-card"
import { FoundationalCard } from "@/components/foundational-card"

export default function SkillsPage() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const [selectedFoundational, setSelectedFoundational] = useState<string | null>(null)

  return (
    <div className="min-h-screen py-20 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader title="Skills & Technologies" subtitle="My Developer Toolkit" />

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-20">
          {skills.map((skill, index) => (
            <SkillCard
              key={skill.id}
              name={skill.name}
              icon={skill.icon}
              description={skill.description}
              details={skill.details}
              index={index}
              isSelected={selectedSkill === skill.id}
              onClick={() => setSelectedSkill(selectedSkill === skill.id ? null : skill.id)}
            />
          ))}
        </div>

        {/* Foundational Knowledge - Now as proper cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center text-foreground">Foundational Knowledge</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {foundationalKnowledge.map((item, index) => (
              <FoundationalCard
                key={item.id}
                name={item.name}
                description={item.description}
                index={index}
                isSelected={selectedFoundational === item.id}
                onClick={() => setSelectedFoundational(selectedFoundational === item.id ? null : item.id)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
