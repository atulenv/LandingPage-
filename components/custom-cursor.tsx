"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isOverLink, setIsOverLink] = useState(false)
  const [isOverVideo, setIsOverVideo] = useState(false)

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseEnter = () => setIsVisible(true)
    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isLink =
        target.tagName === "A" || target.tagName === "BUTTON" || target.closest("a") || target.closest("button")

      const isVideo =
        target.tagName === "VIDEO" ||
        target.closest("video") ||
        target.closest(".video-card") ||
        target.closest(".custom-video-player")

      setIsOverLink(!!isLink)
      setIsOverVideo(!!isVideo)
    }

    window.addEventListener("mousemove", updatePosition)
    window.addEventListener("mousemove", handleElementHover)
    document.addEventListener("mouseenter", handleMouseEnter)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mousedown", handleMouseDown)
    document.addEventListener("mouseup", handleMouseUp)

    return () => {
      window.removeEventListener("mousemove", updatePosition)
      window.removeEventListener("mousemove", handleElementHover)
      document.removeEventListener("mouseenter", handleMouseEnter)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mousedown", handleMouseDown)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [])

  // Don't render on mobile devices
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)

    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  if (isMobile) return null

  return (
    <>
      <motion.div
        className={`fixed pointer-events-none z-50 rounded-full mix-blend-difference transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
        animate={{
          x: position.x,
          y: position.y,
          scale: isClicking ? 0.8 : isOverLink ? 0.5 : isOverVideo ? 1.5 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 200,
          mass: 0.5,
        }}
      >
        <div
          className={`rounded-full bg-white transition-all duration-200 ${
            isClicking
              ? "w-6 h-6 opacity-70"
              : isOverLink
                ? "w-12 h-12 opacity-30"
                : isOverVideo
                  ? "w-16 h-16 opacity-20"
                  : "w-4 h-4 opacity-50"
          }`}
        ></div>
      </motion.div>

      {isOverLink && (
        <motion.div
          className="fixed pointer-events-none z-50 rounded-full border border-white mix-blend-difference transition-opacity duration-300 opacity-70"
          animate={{
            x: position.x,
            y: position.y,
            scale: isClicking ? 0.8 : 1,
          }}
          transition={{
            type: "spring",
            damping: 30,
            stiffness: 200,
            mass: 0.5,
          }}
          style={{
            width: "30px",
            height: "30px",
            translateX: "-50%",
            translateY: "-50%",
          }}
        ></motion.div>
      )}

      {isOverVideo && (
        <motion.div
          className="fixed pointer-events-none z-50 flex items-center justify-center rounded-full border border-white mix-blend-difference transition-opacity duration-300 opacity-70"
          animate={{
            x: position.x,
            y: position.y,
            scale: isClicking ? 0.8 : 1,
          }}
          transition={{
            type: "spring",
            damping: 30,
            stiffness: 200,
            mass: 0.5,
          }}
          style={{
            width: "50px",
            height: "50px",
            translateX: "-50%",
            translateY: "-50%",
          }}
        >
          <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
        </motion.div>
      )}
    </>
  )
}
