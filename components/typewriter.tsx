"use client"

import { useEffect, useState } from "react"

interface TypewriterProps {
  text: string
  delay?: number
}

export function Typewriter({ text, delay = 70 }: TypewriterProps) {
  const [displayText, setDisplayText] = useState("")
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[index])
        setIndex((prev) => prev + 1)
      }, delay)
      return () => clearTimeout(timeout)
    }
  }, [index, text, delay])

  return (
    <span className="text-primary text-glow">
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  )
}
