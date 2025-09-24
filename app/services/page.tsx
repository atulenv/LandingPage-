"use client"

import React from "react"

import { useState } from "react"
import ServiceCard from '@/components/service-card';
import Image from "next/image"
import { Film, Video, Camera, Tv, Plane, Users, Scissors, Megaphone } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Service {
  id: number
  title: string
  description: string
  icon: React.ReactNode
  slug: string
  features: string[]
  image: string
  process: {
    title: string
    description: string
  }[]
}

const services: Service[] = [
  {
    id: 1,
    title: "Commercial Production",
    description: "Cinematic brand and product videos that elevate your marketing and drive engagement.",
    icon: <Film className="h-8 w-8 text-amber-400" />,
    slug: "/services/commercial",
    features: [
      "Brand films and anthems",
      "Product launches and demonstrations",
      "TV commercials",
      "Digital advertising content",
      "Lifestyle and testimonial videos",
    ],
    image: "/images/service-commercial.jpg",
    process: [
      {
        title: "Discovery & Strategy",
        description:
          "We begin by understanding your brand, objectives, target audience, and competitive landscape to develop a strategic approach.",
      },
      {
        title: "Creative Development",
        description:
          "Our team creates concepts that align with your brand and marketing goals, developing scripts, storyboards, and visual references.",
      },
      {
        title: "Pre-Production",
        description:
          "We handle all logistics including location scouting, casting, crew assembly, equipment selection, and detailed shot planning.",
      },
      {
        title: "Production",
        description:
          "Our experienced crew captures cinematic footage using state-of-the-art equipment and techniques to bring the vision to life.",
      },
      {
        title: "Post-Production",
        description:
          "We transform raw footage into a polished final product through editing, color grading, sound design, and visual effects.",
      },
    ],
  },
  {
    id: 2,
    title: "Corporate Videos",
    description: "Professional videos for internal communications, training, and company culture.",
    icon: <Video className="h-8 w-8 text-amber-400" />,
    slug: "/services/corporate",
    features: [
      "Company overview videos",
      "Executive interviews and messages",
      "Training and onboarding content",
      "Internal communications",
      "Corporate event documentation",
    ],
    image: "/images/service-corporate.jpg",
    process: [
      {
        title: "Needs Assessment",
        description:
          "We work with your team to understand your communication objectives, target audience, and desired outcomes.",
      },
      {
        title: "Content Planning",
        description:
          "Our team develops a content strategy, messaging framework, and production approach tailored to your corporate needs.",
      },
      {
        title: "Production Preparation",
        description:
          "We coordinate schedules, prepare interview subjects, and set up professional filming environments.",
      },
      {
        title: "Filming",
        description:
          "Our crew captures professional footage with attention to detail, ensuring clear communication and brand consistency.",
      },
      {
        title: "Editing & Delivery",
        description: "We create polished, professional videos with appropriate graphics, music, and branding elements.",
      },
    ],
  },
  {
    id: 3,
    title: "Event Coverage",
    description: "Comprehensive documentation of conferences, galas, and special occasions.",
    icon: <Users className="h-8 w-8 text-amber-400" />,
    slug: "/services/events",
    features: [
      "Multi-camera live event coverage",
      "Conference and seminar documentation",
      "Highlight reels and recap videos",
      "Speaker and presentation recording",
      "Red carpet and gala coverage",
    ],
    image: "/images/service-events.jpg",
    process: [
      {
        title: "Event Planning",
        description:
          "We coordinate with event organizers to understand the schedule, key moments, and technical requirements.",
      },
      {
        title: "Coverage Strategy",
        description:
          "Our team develops a comprehensive plan for camera placement, crew positioning, and content capture.",
      },
      {
        title: "Technical Setup",
        description:
          "We arrive early to set up equipment, test audio/visual systems, and ensure seamless integration with event technology.",
      },
      {
        title: "Event Filming",
        description:
          "Our experienced crew captures all key moments, presentations, and audience reactions with minimal disruption.",
      },
      {
        title: "Post-Event Production",
        description:
          "We create highlight reels, full documentation, or specialized content packages based on your needs.",
      },
    ],
  },
  {
    id: 4,
    title: "Documentary Production",
    description: "Compelling storytelling that captures authentic narratives and real-life stories.",
    icon: <Tv className="h-8 w-8 text-amber-400" />,
    slug: "/services/documentary",
    features: [
      "Short and feature-length documentaries",
      "Mini-documentary series",
      "Brand documentaries",
      "Human interest stories",
      "Historical and cultural documentation",
    ],
    image: "/images/service-documentary.jpg",
    process: [
      {
        title: "Story Development",
        description:
          "We research and develop the documentary concept, identifying key themes, subjects, and narrative approach.",
      },
      {
        title: "Pre-Production Planning",
        description:
          "Our team creates a production plan including interview subjects, locations, archival materials, and visual approach.",
      },
      {
        title: "Principal Photography",
        description:
          "We conduct interviews and capture observational footage with sensitivity to the subject matter and participants.",
      },
      {
        title: "Additional Content Gathering",
        description:
          "We source archival materials, b-roll, and supporting visual elements to enhance the storytelling.",
      },
      {
        title: "Documentary Editing",
        description: "Our editors craft a compelling narrative structure, balancing information with emotional impact.",
      },
    ],
  },
  {
    id: 5,
    title: "Aerial Cinematography",
    description: "Breathtaking drone footage that provides unique perspectives and stunning visuals.",
    icon: <Plane className="h-8 w-8 text-amber-400" />,
    slug: "/services/aerial",
    features: [
      "Drone cinematography",
      "Aerial property and location showcases",
      "Landscape and nature footage",
      "Event aerial coverage",
      "Architectural and construction documentation",
    ],
    image: "/images/service-aerial.jpg",
    process: [
      {
        title: "Flight Planning",
        description:
          "We assess locations, identify optimal flight paths, and secure necessary permissions and clearances.",
      },
      {
        title: "Weather and Conditions Assessment",
        description:
          "Our team monitors weather conditions and schedules flights during optimal lighting and wind conditions.",
      },
      {
        title: "Equipment Selection",
        description:
          "We choose the appropriate drone and camera package based on the specific requirements of your project.",
      },
      {
        title: "Aerial Filming",
        description: "Our FAA-certified drone pilots capture smooth, stable footage with creative camera movements.",
      },
      {
        title: "Post-Processing",
        description:
          "We enhance aerial footage through color grading, stabilization, and integration with ground-based footage.",
      },
    ],
  },
  {
    id: 6,
    title: "Music Videos",
    description: "Creative visual interpretations that enhance musical artistry and expression.",
    icon: <Camera className="h-8 w-8 text-amber-400" />,
    slug: "/services/music-videos",
    features: [
      "Narrative music videos",
      "Performance-based videos",
      "Lyric videos",
      "Concept and experimental videos",
      "Live concert footage",
    ],
    image: "/images/service-music.jpg",
    process: [
      {
        title: "Creative Consultation",
        description: "We collaborate with artists to understand their vision, musical style, and visual preferences.",
      },
      {
        title: "Concept Development",
        description:
          "Our team creates unique visual concepts that complement the music and enhance the artist's image.",
      },
      {
        title: "Production Design",
        description:
          "We develop the visual aesthetic through location selection, set design, wardrobe, and visual effects planning.",
      },
      {
        title: "Video Production",
        description: "Our crew captures performance footage and narrative elements with creative camera techniques.",
      },
      {
        title: "Stylized Editing",
        description:
          "We create a rhythmic, visually engaging edit with effects and color treatment that matches the music.",
      },
    ],
  },
  {
    id: 7,
    title: "Post-Production",
    description: "Expert editing, color grading, sound design, and visual effects to perfect your content.",
    icon: <Scissors className="h-8 w-8 text-amber-400" />,
    slug: "/services/post-production",
    features: [
      "Video editing and assembly",
      "Color grading and correction",
      "Sound design and mixing",
      "Motion graphics and animation",
      "Visual effects and compositing",
    ],
    image: "/images/service-post.jpg",
    process: [
      {
        title: "Content Review",
        description:
          "We organize and review all footage, identifying the best takes and moments to include in the final product.",
      },
      {
        title: "Rough Cut Assembly",
        description: "Our editors create an initial edit that establishes structure, pacing, and narrative flow.",
      },
      {
        title: "Refinement and Feedback",
        description:
          "We collaborate with clients through revision rounds to perfect the edit and ensure all objectives are met.",
      },
      {
        title: "Visual Enhancement",
        description:
          "Our team applies color grading, graphics, and visual effects to create a polished, professional look.",
      },
      {
        title: "Audio Finishing",
        description:
          "We perfect the sound through dialogue enhancement, sound design, music integration, and final mixing.",
      },
    ],
  },
  {
    id: 8,
    title: "Social Media Content",
    description: "Engaging short-form videos optimized for social platforms and audience engagement.",
    icon: <Megaphone className="h-8 w-8 text-amber-400" />,
    slug: "/services/social-media",
    features: [
      "Platform-specific video content",
      "Short-form video series",
      "Social media campaigns",
      "Behind-the-scenes content",
      "Vertical video for Stories and Reels",
    ],
    image: "/images/service-social.jpg",
    process: [
      {
        title: "Platform Strategy",
        description: "We develop a content approach tailored to specific social platforms and audience behaviors.",
      },
      {
        title: "Content Planning",
        description:
          "Our team creates concepts that are attention-grabbing, shareable, and aligned with your brand voice.",
      },
      {
        title: "Efficient Production",
        description: "We utilize streamlined production methods to create multiple content pieces in a single session.",
      },
      {
        title: "Platform Optimization",
        description: "Our editors format content specifically for each platform's requirements and best practices.",
      },
      {
        title: "Analytics Integration",
        description: "We provide insights on performance and recommendations for future content optimization.",
      },
    ],
  },
]

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState("all")
  
  const [heroRef, heroInView] = useInView({ threshold: 0.1, triggerOnce: true })
  const { ref: servicesRef, inView: servicesInView } = useInView({ threshold: 0.1, triggerOnce: true });
  const processRef = React.createRef<HTMLDivElement>();
  const processInView = true;

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  return (
    <main className="bg-black text-white pt-24">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-neutral-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <Image 
            src="/images/services-hero-bg.jpg" 
            alt="Film production services" 
            fill 
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80"></div>
        
        <motion.div 
          ref={heroRef}
          initial="hidden"
          animate={heroInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="container mx-auto px-6 relative z-10"
        >
          <motion.div variants={fadeInUp} className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">Our Services</h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Comprehensive video production services tailored to your unique vision and objectives.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="flex flex-wrap justify-center gap-4 mb-12">
              <TabsTrigger value="all" className="rounded-full">All Services</TabsTrigger>
              <TabsTrigger value="commercial" className="rounded-full">Commercial</TabsTrigger>
              <TabsTrigger value="corporate" className="rounded-full">Corporate</TabsTrigger>
              <TabsTrigger value="events" className="rounded-full">Events</TabsTrigger>
              <TabsTrigger value="creative" className="rounded-full">Creative</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all">
              <motion.div 
                ref={servicesRef}
                initial="hidden"
                animate={servicesInView ? "visible" : "hidden"}
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {services.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </motion.div>
            </TabsContent>
            
            <TabsContent value="commercial">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services
                  .filter(s => ["Commercial Production", "Social Media Content"].includes(s.title))
                  .map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))
                }
              </div>
            </TabsContent>
            
            <TabsContent value="corporate">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services
                  .filter(s => ["Corporate Videos", "Event Coverage"].includes(s.title))
                  .map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))
                }
              </div>
            </TabsContent>
            
            <TabsContent value="events">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services
                  .filter(s => ["Event Coverage", "Aerial Cinematography"].includes(s.title))
                  .map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))
                }
              </div>
            </TabsContent>
            
            <TabsContent value="creative">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services
                  .filter(s => ["Documentary Production", "Music Videos", "Post-Production"].includes(s.title))
                  .map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))
                }
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-neutral-900">
        <motion.div 
          ref={processRef}
          initial="hidden"
          animate={processInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="container mx-auto px-6"
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Production Process</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We follow a comprehensive approach to ensure every project achieves excellence from concept to completion.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative h-[600px] rounded-lg overflow-hidden">
              <Image
                src="/images/production-process.jpg"
                alt="Eight8 Films production process"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            </div>
            
            <div className="space-y-8">
              <div className="relative pl-12">
                <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-black font-bold">1</div>
                <h3 className="text-2xl font-semibold mb-2">Discovery & Strategy</h3>
                <p className="text-gray-300">
                  We begin by understanding your objectives, audience, and vision. This foundation informs our creative approach and ensures alignment with your goals.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </main>
  )
}
