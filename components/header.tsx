"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  {
    href: "/services",
    label: "Services",
    submenu: [
      { href: "/services/commercial", label: "Commercial Production" },
      { href: "/services/corporate", label: "Corporate Videos" },
      { href: "/services/events", label: "Event Coverage" },
      { href: "/services/documentary", label: "Documentary Production" },
      { href: "/services/aerial", label: "Aerial Cinematography" },
      { href: "/services/music-videos", label: "Music Videos" },
      { href: "/services/post-production", label: "Post-Production" },
      { href: "/services/social-media", label: "Social Media Content" },
    ],
  },
  { href: "/work", label: "Our Work" },
  { href: "/blog", label: "Blog" },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollPosition, setScrollPosition] = useState(0)
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    // Close mobile menu when route changes
    setIsMenuOpen(false)
  }, [pathname])

  const toggleSubmenu = (href: string) => {
    if (activeSubmenu === href) {
      setActiveSubmenu(null)
    } else {
      setActiveSubmenu(href)
    }
  }

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(href)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrollPosition > 50 ? "bg-black/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <div className="relative h-12 w-40">
              <Image src="/images/eight8-logo.png" alt="Eight8 Films Logo" fill className="object-contain" />
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.href} className="relative group">
                {link.submenu ? (
                  <>
                    <button
                      onClick={() => toggleSubmenu(link.href)}
                      className={`flex items-center text-gray-300 hover:text-white transition-colors ${
                        isActive(link.href) ? "text-white" : ""
                      }`}
                    >
                      {link.label}
                      <ChevronDown size={16} className="ml-1" />
                    </button>
                    <AnimatePresence>
                      {(activeSubmenu === link.href || (!activeSubmenu && isActive(link.href))) && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 mt-2 w-64 rounded-md shadow-lg bg-black/90 backdrop-blur-md ring-1 ring-black ring-opacity-5 z-50"
                        >
                          <div className="py-1">
                            {link.submenu.map((sublink) => (
                              <Link
                                key={sublink.href}
                                href={sublink.href}
                                className={`block px-4 py-2 text-sm ${
                                  isActive(sublink.href)
                                    ? "text-amber-400"
                                    : "text-gray-300 hover:text-white hover:bg-white/10"
                                }`}
                              >
                                {sublink.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className={`text-gray-300 hover:text-white transition-colors hover-underline ${
                      isActive(link.href) ? "text-white" : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            <Link
              href="/contact"
              className="px-6 py-2 border border-white/20 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-300 btn-cinematic"
            >
              Get in Touch
            </Link>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col space-y-6">
              {navLinks.map((link) => (
                <div key={link.href} className="flex flex-col">
                  {link.submenu ? (
                    <>
                      <button
                        onClick={() => toggleSubmenu(link.href)}
                        className={`flex items-center justify-between text-xl py-2 ${
                          isActive(link.href) ? "text-white" : "text-gray-300"
                        }`}
                      >
                        {link.label}
                        <ChevronDown
                          size={20}
                          className={`transition-transform ${activeSubmenu === link.href ? "rotate-180" : ""}`}
                        />
                      </button>
                      <AnimatePresence>
                        {activeSubmenu === link.href && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="ml-4 mt-2 flex flex-col space-y-2"
                          >
                            {link.submenu.map((sublink) => (
                              <Link
                                key={sublink.href}
                                href={sublink.href}
                                className={`py-2 ${
                                  isActive(sublink.href) ? "text-amber-400" : "text-gray-400 hover:text-white"
                                }`}
                                onClick={() => setIsMenuOpen(false)}
                              >
                                {sublink.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className={`text-xl py-2 ${
                        isActive(link.href) ? "text-white" : "text-gray-300 hover:text-white"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
              <Link
                href="/contact"
                className="px-6 py-3 border border-white/20 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-300 text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
