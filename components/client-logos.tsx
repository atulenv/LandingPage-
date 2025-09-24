"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

interface Client {
  id: number
  name: string
  logo: string
}

const clients: Client[] = [
  {
    id: 1,
    name: "Horizon Technologies",
    logo: "/images/client-1.png",
  },
  {
    id: 2,
    name: "Elevate Brands",
    logo: "/images/client-2.png",
  },
  {
    id: 3,
    name: "Global Summit Series",
    logo: "/images/client-3.png",
  },
  {
    id: 4,
    name: "Coastal Properties",
    logo: "/images/client-4.png",
  },
  {
    id: 5,
    name: "Artisan Collective",
    logo: "/images/client-5.png",
  },
  {
    id: 6,
    name: "Pulse Fitness",
    logo: "/images/client-6.png",
  },
  {
    id: 7,
    name: "Innovate Tech",
    logo: "/images/client-7.png",
  },
  {
    id: 8,
    name: "Luxury Retreats",
    logo: "/images/client-8.png",
  },
  {
    id: 9,
    name: "National Geographic",
    logo: "/images/client-9.png",
  },
  {
    id: 10,
    name: "TechForward",
    logo: "/images/client-10.png",
  },
  {
    id: 11,
    name: "Fusion Culinary Group",
    logo: "/images/client-11.png",
  },
  {
    id: 12,
    name: "Urban Apparel",
    logo: "/images/client-12.png",
  },
]

export default function ClientLogos() {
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
      className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-12"
    >
      {clients.map((client) => (
        <motion.div key={client.id} variants={item}>
          <div className="flex items-center justify-center group">
            <div className="relative h-16 w-full opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0 transform group-hover:scale-110 transition-all">
              <Image src={client.logo || "/placeholder.svg"} alt={client.name} fill className="object-contain" />
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
