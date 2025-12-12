"use client"

import { useState } from "react"
import { certifications } from "@/lib/data"
import { SectionHeader } from "@/components/section-header"
import { CertificationCard } from "@/components/certification-card"

export default function CertificationsPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <div className="min-h-screen py-20 md:py-32">
      <div className="container mx-auto px-6">
        <SectionHeader title="Certifications" subtitle="My Continuous Learning Journey" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <CertificationCard
              key={cert.id}
              title={cert.title}
              provider={cert.provider}
              icon={cert.icon}
              description={cert.description}
              certificateLink={cert.certificateLink}
              index={index}
              isSelected={selectedId === cert.id}
              onClick={() => setSelectedId(selectedId === cert.id ? null : cert.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
