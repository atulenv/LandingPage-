"use client"

import type React from "react"

import { useRef } from "react"
import { useInView } from "react-intersection-observer"
import { motion, useScroll, useTransform } from "framer-motion"

interface ParallaxSectionProps {
  children: React.ReactNode
  speed?: number
  direction?: "up" | "down"
}

export default function ParallaxSection({ children, speed = 0.1, direction = "up" }: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: false,
  })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], direction === "up" ? [100, -100] : [-100, 100])

  return (
    <div ref={sectionRef} className="relative overflow-hidden">
      <motion.div
        ref={ref}
        style={{ y }}
        transition={{ type: "spring", stiffness: 100 }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}
