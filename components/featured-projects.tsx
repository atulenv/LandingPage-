"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Play, ChevronRight } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

interface Project {
  id: number
  title: string
  category: string
  thumbnail: string
  client: string
  year: string
  slug: string
  featured?: boolean
  description?: string
}

const projects: Project[] = [
  {
    id: 1,
    title: "Horizon - Brand Film",
    category: "Commercial",
    thumbnail: "/images/project-1.jpg",
    client: "Horizon Technologies",
    year: "2023",
    slug: "/work/horizon-brand-film",
    featured: true,
    description: "A cinematic brand film showcasing Horizon's innovative technology solutions.",
  },
  {
    id: 2,
    title: "Summit Global Conference",
    category: "Event Coverage",
    thumbnail: "/images/project-2.jpg",
    client: "Global Summit Series",
    year: "2023",
    slug: "/work/summit-global-conference",
    featured: true,
    description: "Comprehensive coverage of the annual Global Summit tech conference in San Francisco.",
  },
  {
    id: 3,
    title: "Elevate - Product Launch",
    category: "Commercial",
    thumbnail: "/images/project-3.jpg",
    client: "Elevate Brands",
    year: "2022",
    slug: "/work/elevate-product-launch",
    featured: true,
    description: "A dynamic product launch video for Elevate's new premium skincare line.",
  },
  {
    id: 4,
    title: "Coastal Luxury Homes",
    category: "Real Estate",
    thumbnail: "/images/project-4.jpg",
    client: "Coastal Properties",
    year: "2023",
    slug: "/work/coastal-luxury-homes",
    featured: true,
    description: "Cinematic property tours showcasing exclusive oceanfront real estate.",
  },
  {
    id: 5,
    title: "Artisan - Documentary Series",
    category: "Documentary",
    thumbnail: "/images/project-5.jpg",
    client: "Artisan Collective",
    year: "2022",
    slug: "/work/artisan-documentary",
    featured: true,
    description: "An intimate documentary series following master craftspeople and their creative processes.",
  },
  {
    id: 6,
    title: "Pulse Fitness Campaign",
    category: "Commercial",
    thumbnail: "/images/project-6.jpg",
    client: "Pulse Fitness",
    year: "2023",
    slug: "/work/pulse-fitness-campaign",
    featured: true,
    description: "A high-energy commercial campaign for a premium fitness brand.",
  },
  {
    id: 7,
    title: "Wilderness - Nature Documentary",
    category: "Documentary",
    thumbnail: "/images/project-7.jpg",
    client: "National Geographic",
    year: "2022",
    slug: "/work/wilderness-documentary",
    description: "An immersive nature documentary exploring untouched wilderness areas.",
  },
  {
    id: 8,
    title: "Fusion Restaurant Opening",
    category: "Event Coverage",
    thumbnail: "/images/project-8.jpg",
    client: "Fusion Culinary Group",
    year: "2023",
    slug: "/work/fusion-restaurant-opening",
    description: "Coverage of an exclusive restaurant opening event in downtown Los Angeles.",
  },
  {
    id: 9,
    title: "Tech Innovators Conference",
    category: "Event Coverage",
    thumbnail: "/images/project-9.jpg",
    client: "TechForward",
    year: "2023",
    slug: "/work/tech-innovators-conference",
    description: "Multi-camera coverage of a major technology conference with keynote speakers.",
  },
]

const categories = ["All", "Commercial", "Documentary", "Event Coverage", "Real Estate"]

export default function FeaturedProjects() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory)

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
    <div ref={ref}>
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full transition-all duration-300 ${
              activeCategory === category ? "bg-amber-500 text-black" : "bg-white/10 hover:bg-white/20 text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {filteredProjects.map((project) => (
          <motion.div key={project.id} variants={item}>
            <Link
              href={project.slug}
              className="group block"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="relative aspect-video rounded-lg overflow-hidden video-card">
                <Image
                  src={project.thumbnail || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <div className="w-16 h-16 flex items-center justify-center rounded-full bg-amber-500/90 text-black animate-pulse-glow">
                    <Play size={24} className="ml-1" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-amber-400 text-sm mb-2">{project.category}</p>
                      <h3 className="text-xl font-semibold group-hover:text-amber-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-300 text-sm mt-1">
                        {project.client}, {project.year}
                      </p>
                    </div>
                    <div
                      className={`transition-opacity duration-300 ${hoveredProject === project.id ? "opacity-100" : "opacity-0"}`}
                    >
                      <ChevronRight size={24} className="text-amber-400" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
