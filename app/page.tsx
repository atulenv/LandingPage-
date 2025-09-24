"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Play, ChevronRight, ChevronDown, ArrowRight } from "lucide-react"
import VideoShowcase from "@/components/video-showcase"
import TestimonialSlider from "@/components/testimonial-slider"
import FeaturedProjects from "@/components/featured-projects"
import ServicesGrid from "@/components/services-grid"
import ClientLogos from "@/components/client-logos"
import ParallaxSection from "@/components/parallax-section"
import AwardsMarquee from "@/components/awards-marquee"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { useInView } from "react-intersection-observer"
import CountUp from "react-countup"
import { Swiper, SwiperSlide } from "swiper/react"
import { EffectFade, Autoplay, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/effect-fade"
import "swiper/css/pagination"

const heroSlides = [
  {
    id: 1,
    title: "Cinematic Storytelling",
    subtitle: "Redefined",
    description:
      "Premium video production that captures your vision with unparalleled creativity and technical excellence.",
    image: "/images/hero-slide-1.jpg",
    video: "/videos/hero-background.mp4",
  },
  {
    id: 2,
    title: "Captivating Visuals",
    subtitle: "Unforgettable Impact",
    description: "Creating powerful visual narratives that resonate with audiences and elevate your brand.",
    image: "/images/hero-slide-2.jpg",
  },
  {
    id: 3,
    title: "Technical Excellence",
    subtitle: "Creative Vision",
    description: "Combining cutting-edge technology with artistic innovation to bring your story to life.",
    image: "/images/hero-slide-3.jpg",
  },
]

export default function Home() {
  const [scrollPosition, setScrollPosition] = useState(0)
  const { toast } = useToast()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0)
  const [isHeroVideoPlaying, setIsHeroVideoPlaying] = useState(true)

  // Parallax refs
  const heroRef = useRef(null)
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  const heroY = useTransform(heroScrollProgress, [0, 1], ["0%", "30%"])
  const heroOpacity = useTransform(heroScrollProgress, [0, 0.5], [1, 0])

  // Animation refs
  const [aboutRef, aboutInView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [statsRef, statsInView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [servicesRef, servicesInView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [projectsRef, projectsInView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [testimonialsRef, testimonialsInView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [clientsRef, clientsInView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [ctaRef, ctaInView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [processRef, processInView] = useInView({ threshold: 0.1, triggerOnce: true })

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    // Initialize reveal on scroll elements
    const revealElements = document.querySelectorAll(".reveal-on-scroll")

    const revealOnScroll = () => {
      for (let i = 0; i < revealElements.length; i++) {
        const windowHeight = window.innerHeight
        const elementTop = revealElements[i].getBoundingClientRect().top
        const elementVisible = 150

        if (elementTop < windowHeight - elementVisible) {
          revealElements[i].classList.add("revealed")
        }
      }
    }

    window.addEventListener("scroll", revealOnScroll)
    revealOnScroll() // Check on initial load

    return () => window.removeEventListener("scroll", revealOnScroll)
  }, [])

  const handleVideoLoad = () => {
    setVideoLoaded(true)
  }

  const scrollToShowreel = () => {
    document.getElementById("showreel")?.scrollIntoView({ behavior: "smooth" })
    toast({
      title: "Playing Showreel",
      description: "Enjoy our latest cinematic work",
    })
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const scaleUp = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const slideIn = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  const processSteps = [
    {
      title: "Discovery",
      description:
        "We begin by understanding your vision, goals, and target audience to create a strategic foundation.",
      icon: "/images/process-discovery.png",
    },
    {
      title: "Creative Development",
      description: "Our team crafts concepts and storyboards that align with your brand and objectives.",
      icon: "/images/process-creative.png",
    },
    {
      title: "Production",
      description: "Using state-of-the-art equipment, we capture stunning visuals with meticulous attention to detail.",
      icon: "/images/process-production.png",
    },
    {
      title: "Post-Production",
      description:
        "We transform raw footage into polished content through expert editing, color grading, and sound design.",
      icon: "/images/process-post.png",
    },
    {
      title: "Delivery",
      description: "The final product is delivered in optimal formats for your specific distribution channels.",
      icon: "/images/process-delivery.png",
    },
  ]

  return (
    <main className="relative overflow-x-hidden bg-black text-white film-grain premium-scrollbar">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden letterbox">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 w-full h-full">
          <Swiper
            modules={[EffectFade, Autoplay, Pagination]}
            effect="fade"
            speed={1500}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              renderBullet: (index, className) => {
                return `<span class="${className} w-3 h-3 bg-white/30 hover:bg-amber-500/50"></span>`
              },
            }}
            onSlideChange={(swiper) => setCurrentHeroSlide(swiper.activeIndex)}
            className="h-full"
          >
            {heroSlides.map((slide, index) => (
              <SwiperSlide key={slide.id} className="h-full">
                <div className="absolute inset-0 w-full h-full">
                  {slide.video ? (
                    <video
                      ref={videoRef}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${
                        videoLoaded ? "opacity-60" : "opacity-0"
                      }`}
                      onLoadedData={handleVideoLoad}
                    >
                      {/* Add a conditional check to ensure slide.video is not null or undefined */}
                      {slide.video && (
                        <source src={slide.video} type="video/mp4" />
                      )}
                    </video>
                  ) : (
                    <Image
                      src={slide.image || "/placeholder.svg"}
                      alt={slide.title}
                      fill
                      className="object-cover opacity-60"
                      priority
                    />
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black"></div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        <div className="container mx-auto px-6 relative z-10 mt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHeroSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl mx-auto text-center"
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight tracking-tight cinematic-text-glow">
                <span className="block">{heroSlides[currentHeroSlide].title}</span>
                <span className="block text-gradient">{heroSlides[currentHeroSlide].subtitle}</span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto">
                {heroSlides[currentHeroSlide].description}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link
                  href="/work"
                  className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-medium rounded-full transition-all duration-300 flex items-center gap-2 group btn-premium"
                >
                  View Our Work
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Button
                  variant="outline"
                  className="px-8 py-4 border border-white/30 bg-white/10 backdrop-filter backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-300 flex items-center gap-2 luxury-button"
                  onClick={scrollToShowreel}
                >
                  <Play size={18} className="fill-white" />
                  Watch Showreel
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 scroll-indicator">
          <p className="text-white/70 mb-2 text-sm">Scroll to Explore</p>
          <button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="text-white/70 hover:text-white transition-colors"
            aria-label="Scroll to About section"
          >
            <ChevronDown size={24} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-neutral-900 cinematic-section-transition">
        <motion.div
          ref={aboutRef}
          initial="hidden"
          animate={aboutInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="container mx-auto px-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 cinematic-text">
                Crafting Visual Excellence Since 2015
              </h2>
              <div className="elegant-divider mb-8"></div>
              <p className="text-gray-300 mb-6">
                Eight8 Films is a collective of award-winning filmmakers, cinematographers, and visual storytellers
                dedicated to creating exceptional video content that resonates with audiences and elevates brands.
              </p>
              <p className="text-gray-300 mb-8">
                With our state-of-the-art equipment and innovative approach, we transform concepts into compelling
                visual narratives that captivate, inspire, and drive results.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center text-amber-400 hover:text-amber-300 font-medium group hover-underline luxury-hover"
              >
                Learn more about our story
                <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div
              variants={scaleUp}
              className="relative h-[500px] rounded-lg overflow-hidden spotlight premium-image-overlay"
            >
              <Image src="/images/team-photo.jpg" alt="Eight8 Films Team" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-xl font-medium mb-2">Our Approach</p>
                <div className="flex gap-4">
                  <div className="bg-white/10 backdrop-filter backdrop-blur-sm px-4 py-3 rounded-lg frosted-glass">
                    <p className="text-amber-400 font-bold text-2xl">
                      <CountUp end={150} suffix="+" duration={2.5} enableScrollSpy scrollSpyOnce />
                    </p>
                    <p className="text-sm text-gray-300">Projects Completed</p>
                  </div>
                  <div className="bg-white/10 backdrop-filter backdrop-blur-sm px-4 py-3 rounded-lg frosted-glass">
                    <p className="text-amber-400 font-bold text-2xl">
                      <CountUp end={35} suffix="+" duration={2.5} enableScrollSpy scrollSpyOnce />
                    </p>
                    <p className="text-sm text-gray-300">Industry Awards</p>
                  </div>
                  <div className="bg-white/10 backdrop-filter backdrop-blur-sm px-4 py-3 rounded-lg frosted-glass">
                    <p className="text-amber-400 font-bold text-2xl">
                      <CountUp end={98} suffix="%" duration={2.5} enableScrollSpy scrollSpyOnce />
                    </p>
                    <p className="text-sm text-gray-300">Client Satisfaction</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-black" ref={processRef}>
        <motion.div
          initial="hidden"
          animate={processInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="container mx-auto px-6"
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 cinematic-text">Our Creative Process</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We follow a comprehensive approach to ensure every project achieves excellence from concept to completion.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="relative luxury-card p-6 rounded-xl text-center"
                custom={index}
              >
                <div className="w-16 h-16 mx-auto mb-4 relative">
                  <Image
                    src={step.icon || "/placeholder.svg"}
                    alt={step.title}
                    width={64}
                    height={64}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2 gold-text">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ArrowRight className="text-amber-500" size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Awards Marquee */}
      <section className="py-12 bg-neutral-900">
        <div className="container mx-auto px-6 text-center mb-8">
          <h3 className="text-2xl font-bold mb-2 cinematic-text-glow">Award-Winning Excellence</h3>
          <p className="text-gray-400">Recognized by the industry's most prestigious organizations</p>
        </div>
        <AwardsMarquee />
      </section>

      {/* Showreel Section */}
      <section id="showreel" className="py-24 bg-black relative overflow-hidden">
        <ParallaxSection>
          <div className="container mx-auto px-6 text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 cinematic-text">Our Showreel</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experience the quality and creativity that defines Eight8 Films through our latest showreel.
            </p>
          </div>

          <div className="max-w-5xl mx-auto px-6">
            <div className="rounded-lg overflow-hidden luxury-shadow">
              <VideoShowcase videoUrl="/videos/showreel.mp4" />
            </div>
          </div>
        </ParallaxSection>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-neutral-900 cinematic-section-transition" ref={servicesRef}>
        <motion.div
          initial="hidden"
          animate={servicesInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="container mx-auto px-6"
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 cinematic-text">Our Services</h2>
            <div className="elegant-divider w-24 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From concept to completion, we offer comprehensive video production services tailored to your unique
              vision.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <ServicesGrid />
          </motion.div>

          <motion.div variants={fadeInUp} className="text-center mt-16">
            <Link
              href="/services"
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-medium rounded-full transition-all duration-300 inline-flex items-center gap-2 group btn-premium"
            >
              Explore All Services
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-black" ref={projectsRef}>
        <motion.div
          initial="hidden"
          animate={projectsInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="container mx-auto px-6"
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 cinematic-text">Featured Projects</h2>
            <div className="elegant-divider w-24 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explore our portfolio of award-winning work across various industries and styles.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <FeaturedProjects />
          </motion.div>

          <motion.div variants={fadeInUp} className="text-center mt-16">
            <Link
              href="/work"
              className="px-8 py-4 border border-white/30 bg-white/10 backdrop-filter backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-300 inline-flex items-center gap-2 group luxury-button"
            >
              View All Projects
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-neutral-900 cinematic-section-transition" ref={testimonialsRef}>
        <motion.div
          initial="hidden"
          animate={testimonialsInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="container mx-auto px-6"
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 cinematic-text">Client Testimonials</h2>
            <div className="elegant-divider w-24 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Hear what our clients have to say about their experience working with Eight8 Films.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <TestimonialSlider />
          </motion.div>
        </motion.div>
      </section>

      {/* Clients */}
      <section className="py-24 bg-black" ref={clientsRef}>
        <motion.div
          initial="hidden"
          animate={clientsInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="container mx-auto px-6"
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 cinematic-text">Trusted By</h2>
            <div className="elegant-divider w-24 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We've had the privilege of working with leading brands across industries.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <ClientLogos />
          </motion.div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-amber-500 text-black" ref={ctaRef}>
        <motion.div
          initial="hidden"
          animate={ctaInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="container mx-auto px-6"
        >
          <motion.div variants={fadeInUp} className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Ready to Bring Your Vision to Life?</h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto">
              Let's collaborate to create exceptional video content that tells your story and achieves your goals.
            </p>
            <Link
              href="/contact"
              className="px-8 py-4 bg-black hover:bg-neutral-800 text-white font-medium rounded-full transition-all duration-300 inline-flex items-center gap-2 group btn-premium"
            >
              Start Your Project
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  )
}
