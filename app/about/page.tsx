"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Award, Users, Clock, Film, Camera, Clapperboard } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface TeamMember {
  id: number
  name: string
  position: string
  image: string
  bio: string
  social: {
    instagram?: string
    linkedin?: string
    twitter?: string
  }
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "David Rodriguez",
    position: "Founder & Creative Director",
    image: "/images/team-1.jpg",
    bio: "With over 15 years of experience in film and commercial production, David founded Eight8 Films with a vision to create cinematic storytelling for brands and organizations. His work has been recognized at Cannes Lions, D&AD, and the One Show.",
    social: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
  },
  {
    id: 2,
    name: "Sarah Chen",
    position: "Director of Photography",
    image: "/images/team-2.jpg",
    bio: "Sarah is an award-winning cinematographer whose visual style combines technical precision with artistic vision. Her background in fine arts influences her unique approach to composition and lighting in every project.",
    social: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: 3,
    name: "Michael Thompson",
    position: "Executive Producer",
    image: "/images/team-3.jpg",
    bio: "Michael oversees production operations and client relationships, ensuring every project is delivered with excellence. His background in both film and business gives him a unique perspective on creating content that achieves strategic objectives.",
    social: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
  },
  {
    id: 4,
    name: "Olivia Martinez",
    position: "Post-Production Director",
    image: "/images/team-4.jpg",
    bio: "Olivia leads our post-production team, bringing stories to life through editing, color grading, and sound design. Her attention to detail and narrative sensibility elevate every project that passes through her hands.",
    social: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: 5,
    name: "James Wilson",
    position: "Aerial Cinematographer",
    image: "/images/team-5.jpg",
    bio: "James specializes in drone cinematography, capturing breathtaking aerial perspectives for our projects. His technical expertise and creative eye result in stunning visuals that add a unique dimension to our storytelling.",
    social: {
      instagram: "https://instagram.com",
      twitter: "https://twitter.com",
    },
  },
  {
    id: 6,
    name: "Emma Johnson",
    position: "Production Manager",
    image: "/images/team-6.jpg",
    bio: "Emma ensures that every production runs smoothly from pre-production through final delivery. Her organizational skills and problem-solving abilities keep projects on schedule and within budget without compromising creative vision.",
    social: {
      linkedin: "https://linkedin.com",
    },
  },
]

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState("story")

  const [heroRef, heroInView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [storyRef, storyInView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [statsRef, statsInView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [teamRef, teamInView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [ctaRef, ctaInView] = useInView({ threshold: 0.1, triggerOnce: true })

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

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  return (
    <main className="bg-black text-white pt-24">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-neutral-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <Image src="/images/about-hero-bg.jpg" alt="Film production background" fill className="object-cover" />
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
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">About Eight8 Films</h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              We are a collective of passionate filmmakers, cinematographers, and storytellers dedicated to creating
              exceptional visual content.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Tabs Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <Tabs defaultValue="story" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-3 max-w-md mx-auto mb-12">
              <TabsTrigger value="story">Our Story</TabsTrigger>
              <TabsTrigger value="approach">Our Approach</TabsTrigger>
              <TabsTrigger value="equipment">Equipment</TabsTrigger>
            </TabsList>

            <TabsContent value="story">
              <motion.div
                ref={storyRef}
                initial="hidden"
                animate={storyInView ? "visible" : "hidden"}
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
              >
                <motion.div variants={fadeInUp}>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Journey</h2>
                  <p className="text-gray-300 mb-4">
                    Founded in 2015 by David Rodriguez, Eight8 Films began as a small team with a big vision: to create
                    cinematic storytelling that resonates with audiences and elevates brands.
                  </p>
                  <p className="text-gray-300 mb-4">
                    The name "Eight8" represents our commitment to infinity (∞) in creativity and excellence. Over the
                    years, we've grown into a full-service production company with a diverse portfolio spanning
                    commercials, documentaries, corporate videos, and event coverage.
                  </p>
                  <p className="text-gray-300 mb-6">
                    Our work has been recognized with over 35 industry awards, including Cannes Lions, Clios, and Webby
                    Awards. But our greatest achievement is the trust we've built with clients who return to us for
                    their visual storytelling needs.
                  </p>
                </motion.div>
                <motion.div variants={fadeInUp} className="relative h-[500px] rounded-lg overflow-hidden">
                  <Image src="/images/about-story.jpg" alt="Eight8 Films journey" fill className="object-cover" />
                </motion.div>
              </motion.div>
            </TabsContent>

            <TabsContent value="approach">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="relative h-[500px] rounded-lg overflow-hidden order-2 md:order-1">
                  <Image src="/images/about-approach.jpg" alt="Eight8 Films approach" fill className="object-cover" />
                </div>
                <div className="order-1 md:order-2">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Creative Philosophy</h2>
                  <p className="text-gray-300 mb-4">
                    At Eight8 Films, we believe that every brand, event, and story deserves cinematic treatment. Our
                    approach combines technical excellence with creative vision to produce content that captivates and
                    inspires.
                  </p>
                  <p className="text-gray-300 mb-4">
                    We begin each project with deep discovery, understanding your objectives, audience, and unique
                    story. This foundation informs our creative development, where we craft concepts that align with
                    your vision while pushing creative boundaries.
                  </p>
                  <p className="text-gray-300 mb-6">
                    During production and post-production, our attention to detail ensures that every frame serves the
                    story. From lighting and composition to color grading and sound design, we create a cohesive visual
                    experience that achieves your goals.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <Film className="w-5 h-5 text-amber-500" />
                      </div>
                      <div>
                        <h3 className="font-medium text-lg">Cinematic Storytelling</h3>
                        <p className="text-gray-400">Creating emotional connections through visual narrative</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <Camera className="w-5 h-5 text-amber-500" />
                      </div>
                      <div>
                        <h3 className="font-medium text-lg">Technical Excellence</h3>
                        <p className="text-gray-400">Utilizing cutting-edge equipment and techniques</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center mr-4 flex-shrink-0">
                        <Clapperboard className="w-5 h-5 text-amber-500" />
                      </div>
                      <div>
                        <h3 className="font-medium text-lg">Collaborative Process</h3>
                        <p className="text-gray-400">Working closely with clients at every stage</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="equipment">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Gear</h2>
                  <p className="text-gray-300 mb-6">
                    We invest in the latest technology to ensure our productions achieve the highest quality. Our
                    equipment selection is tailored to each project's specific needs, allowing us to capture your vision
                    with precision.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-neutral-900 p-6 rounded-lg">
                      <h3 className="text-xl font-semibold mb-4">Cameras</h3>
                      <ul className="space-y-2 text-gray-300">
                        <li>• ARRI Alexa Mini</li>
                        <li>• RED Gemini 5K</li>
                        <li>• Sony FX9</li>
                        <li>• Canon C500 Mark II</li>
                        <li>• Blackmagic URSA Mini Pro 12K</li>
                      </ul>
                    </div>
                    <div className="bg-neutral-900 p-6 rounded-lg">
                      <h3 className="text-xl font-semibold mb-4">Lenses</h3>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Cooke S4/i Prime Set</li>
                        <li>• ARRI Signature Primes</li>
                        <li>• Canon Sumire Primes</li>
                        <li>• Angenieux Optimo Zooms</li>
                        <li>• Zeiss Supreme Primes</li>
                      </ul>
                    </div>
                    <div className="bg-neutral-900 p-6 rounded-lg">
                      <h3 className="text-xl font-semibold mb-4">Lighting</h3>
                      <ul className="space-y-2 text-gray-300">
                        <li>• ARRI SkyPanel Series</li>
                        <li>• Litepanels Gemini</li>
                        <li>• Aputure 600d Pro</li>
                        <li>• ARRI M-Series HMIs</li>
                        <li>• Astera Titan Tubes</li>
                      </ul>
                    </div>
                    <div className="bg-neutral-900 p-6 rounded-lg">
                      <h3 className="text-xl font-semibold mb-4">Movement</h3>
                      <ul className="space-y-2 text-gray-300">
                        <li>• DJI Inspire 2 Drone</li>
                        <li>• DJI Ronin 2 Gimbal</li>
                        <li>• ARRI Trinity Stabilizer</li>
                        <li>• Dana Dolly System</li>
                        <li>• Technocrane 22</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="relative h-[600px] rounded-lg overflow-hidden">
                  <Image src="/images/about-equipment.jpg" alt="Eight8 Films equipment" fill className="object-cover" />
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-neutral-900">
        <motion.div
          ref={statsRef}
          initial="hidden"
          animate={statsInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="container mx-auto px-6"
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Impact</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Numbers tell part of our story, but the real impact is in the connections we create and the stories we
              tell.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-black/50 p-8 rounded-xl text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Film className="w-8 h-8 text-amber-500" />
              </div>
              <div className="text-5xl font-bold mb-2 text-amber-400">150+</div>
              <p className="text-xl text-gray-300">Projects Completed</p>
            </div>
            <div className="bg-black/50 p-8 rounded-xl text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-amber-500" />
              </div>
              <div className="text-5xl font-bold mb-2 text-amber-400">35+</div>
              <p className="text-xl text-gray-300">Industry Awards</p>
            </div>
            <div className="bg-black/50 p-8 rounded-xl text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-amber-500" />
              </div>
              <div className="text-5xl font-bold mb-2 text-amber-400">75+</div>
              <p className="text-xl text-gray-300">Satisfied Clients</p>
            </div>
            <div className="bg-black/50 p-8 rounded-xl text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-amber-500" />
              </div>
              <div className="text-5xl font-bold mb-2 text-amber-400">8+</div>
              <p className="text-xl text-gray-300">Years of Excellence</p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <motion.div
          ref={teamRef}
          initial="hidden"
          animate={teamInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="container mx-auto px-6"
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Team</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our diverse team of creative professionals brings unique perspectives and specialized expertise to every
              project.
            </p>
          </motion.div>

          <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <motion.div
                key={member.id}
                variants={fadeInUp}
                className="bg-neutral-900 rounded-xl overflow-hidden group"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex space-x-4">
                      {member.social.instagram && (
                        <a
                          href={member.social.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-amber-500 hover:text-black transition-colors"
                          aria-label={`${member.name}'s Instagram`}
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              fillRule="evenodd"
                              d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </a>
                      )}
                      {member.social.twitter && (
                        <a
                          href={member.social.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-amber-500 hover:text-black transition-colors"
                          aria-label={`${member.name}'s Twitter`}
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                          </svg>
                        </a>
                      )}
                      {member.social.linkedin && (
                        <a
                          href={member.social.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-amber-500 hover:text-black transition-colors"
                          aria-label={`${member.name}'s LinkedIn`}
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{member.name}</h3>
                  <p className="text-amber-400 mb-4">{member.position}</p>
                  <p className="text-gray-400">{member.bio}</p>
                </div>
              </motion.div>
            ))}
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Create Something Amazing?</h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto">
              Let's collaborate to bring your vision to life with cinematic storytelling that captivates your audience.
            </p>
            <Link
              href="/contact"
              className="px-8 py-4 bg-black hover:bg-neutral-800 text-white font-medium rounded-full transition-all duration-300 inline-flex items-center gap-2 group btn-cinematic"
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
