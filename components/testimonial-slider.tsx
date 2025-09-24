"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface Testimonial {
  id: number
  name: string
  position: string
  company: string
  image: string
  quote: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "Marketing Director",
    company: "Elevate Brands",
    image: "/images/testimonial-1.jpg",
    quote:
      "Eight8 Films transformed our brand story into a compelling visual narrative that resonated deeply with our audience. Their attention to detail and creative vision exceeded our expectations.",
  },
  {
    id: 2,
    name: "Michael Chen",
    position: "CEO",
    company: "Innovate Tech",
    image: "/images/testimonial-2.jpg",
    quote:
      "Working with Eight8 Films was a game-changer for our product launch. Their team captured the essence of our innovation and delivered a video that drove engagement and conversions beyond our projections.",
  },
  {
    id: 3,
    name: "Jessica Rivera",
    position: "Event Coordinator",
    company: "Global Summit Series",
    image: "/images/testimonial-3.jpg",
    quote:
      "The team at Eight8 Films documented our international conference with exceptional professionalism and creativity. They captured moments we didn't even know were happening, creating a perfect recap of our event.",
  },
  {
    id: 4,
    name: "David Thompson",
    position: "Creative Director",
    company: "Artisan Collective",
    image: "/images/testimonial-4.jpg",
    quote:
      "As a creative agency ourselves, we have high standards. Eight8 Films not only met those standards but raised the bar. Their cinematography and storytelling approach is unmatched in the industry.",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    position: "Brand Manager",
    company: "Luxury Retreats",
    image: "/images/testimonial-5.jpg",
    quote:
      "The cinematic quality of Eight8 Films' work perfectly captured the essence of our luxury properties. Their ability to tell a story through visuals helped us connect emotionally with our target audience.",
  },
]

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [direction, setDirection] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        goToNext()
      }, 8000)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [currentIndex, isPaused])

  const goToPrevious = () => {
    if (isAnimating) return

    setIsAnimating(true)
    setDirection(-1)
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1))

    setTimeout(() => {
      setIsAnimating(false)
    }, 500)
  }

  const goToNext = () => {
    if (isAnimating) return

    setIsAnimating(true)
    setDirection(1)
    setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1))

    setTimeout(() => {
      setIsAnimating(false)
    }, 500)
  }

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) return

    setIsAnimating(true)
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)

    setTimeout(() => {
      setIsAnimating(false)
    }, 500)
  }

  const handleMouseEnter = () => {
    setIsPaused(true)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }

  const handleMouseLeave = () => {
    setIsPaused(false)
  }

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  }

  return (
    <div className="relative max-w-5xl mx-auto" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="w-full"
          >
            <div className="bg-neutral-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                <div className="flex-shrink-0">
                  <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-amber-500 animate-pulse-glow">
                    <Image
                      src={testimonials[currentIndex].image || "/placeholder.svg"}
                      alt={testimonials[currentIndex].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="mb-6 text-amber-500">
                    <Quote size={32} />
                  </div>
                  <blockquote className="text-xl md:text-2xl italic mb-6">
                    {testimonials[currentIndex].quote}
                  </blockquote>
                  <div>
                    <p className="font-semibold text-lg">{testimonials[currentIndex].name}</p>
                    <p className="text-gray-400">
                      {testimonials[currentIndex].position}, {testimonials[currentIndex].company}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center mt-8 space-x-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentIndex ? "bg-amber-500" : "bg-white/30"
            }`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>

      <button
        onClick={goToPrevious}
        className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 w-10 h-10 rounded-full bg-neutral-800/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-amber-500 hover:text-black transition-colors"
        aria-label="Previous testimonial"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={goToNext}
        className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 w-10 h-10 rounded-full bg-neutral-800/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-amber-500 hover:text-black transition-colors"
        aria-label="Next testimonial"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  )
}
