"use client"

import type React from "react"
import { Film, Video, Camera, Tv, Plane, Users, Scissors, Megaphone } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

interface Service {
  id: number
  title: string
  description: string
  icon: React.ReactNode
  slug: string
}

const services: Service[] = [
  {
    id: 1,
    title: "Commercial Production",
    description: "Cinematic brand and product videos that elevate your marketing and drive engagement.",
    icon: <Film className="h-8 w-8 text-amber-400" />,
    slug: "/services/commercial",
  },
  {
    id: 2,
    title: "Corporate Videos",
    description: "Professional videos for internal communications, training, and company culture.",
    icon: <Video className="h-8 w-8 text-amber-400" />,
    slug: "/services/corporate",
  },
  {
    id: 3,
    title: "Event Coverage",
    description: "Comprehensive documentation of conferences, galas, and special occasions.",
    icon: <Users className="h-8 w-8 text-amber-400" />,
    slug: "/services/events",
  },
  {
    id: 4,
    title: "Documentary Production",
    description: "Compelling storytelling that captures authentic narratives and real-life stories.",
    icon: <Tv className="h-8 w-8 text-amber-400" />,
    slug: "/services/documentary",
  },
  {
    id: 5,
    title: "Aerial Cinematography",
    description: "Breathtaking drone footage that provides unique perspectives and stunning visuals.",
    icon: <Plane className="h-8 w-8 text-amber-400" />,
    slug: "/services/aerial",
  },
  {
    id: 6,
    title: "Music Videos",
    description: "Creative visual interpretations that enhance musical artistry and expression.",
    icon: <Camera className="h-8 w-8 text-amber-400" />,
    slug: "/services/music-videos",
  },
  {
    id: 7,
    title: "Post-Production",
    description: "Expert editing, color grading, sound design, and visual effects to perfect your content.",
    icon: <Scissors className="h-8 w-8 text-amber-400" />,
    slug: "/services/post-production",
  },
  {
    id: 8,
    title: "Social Media Content",
    description: "Engaging short-form videos optimized for social platforms and audience engagement.",
    icon: <Megaphone className="h-8 w-8 text-amber-400" />,
    slug: "/services/social-media",
  },
]

export default function ServicesGrid() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      variants={container}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      {services.map((service) => (
        <motion.div key={service.id} variants={item}>
          <Link href={service.slug} className="group">
            <div className="bg-neutral-800/50 backdrop-blur-sm rounded-xl p-6 h-full border border-white/5 hover:border-amber-500/30 transition-all duration-300 hover:bg-neutral-800/80 hover:shadow-lg hover:shadow-amber-500/10">
              <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-amber-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400">{service.description}</p>
            </div>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  )
}
