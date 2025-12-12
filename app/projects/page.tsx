"use client"

import { useState } from "react"
import { projects } from "@/lib/data"
import { SectionHeader } from "@/components/section-header"
import { ProjectCard } from "@/components/project-card"

export default function ProjectsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <div className="min-h-screen py-20 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader title="My Projects" subtitle="Where Ideas Become Reality" />

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              shortDescription={project.shortDescription}
              longDescription={project.longDescription}
              tech={project.tech}
              github={project.github}
              index={index}
              isSelected={selectedId === project.id}
              onClick={() => setSelectedId(selectedId === project.id ? null : project.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
