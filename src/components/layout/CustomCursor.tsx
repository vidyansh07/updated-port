'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isPointer, setIsPointer] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      if (!isVisible) setIsVisible(true)
    }

    const updateCursorType = () => {
      const hoveredElement = document.elementFromPoint(mousePosition.x, mousePosition.y)
      if (hoveredElement) {
        const style = window.getComputedStyle(hoveredElement)
        setIsPointer(style.cursor === 'pointer' || hoveredElement.tagName === 'A' || hoveredElement.tagName === 'BUTTON')
      }
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    window.addEventListener('mousemove', updateMousePosition)
    window.addEventListener('mousemove', updateCursorType)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.removeEventListener('mousemove', updateMousePosition)
      window.removeEventListener('mousemove', updateCursorType)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [mousePosition.x, mousePosition.y, isVisible])

  // Hide on mobile/tablet
  if (typeof window !== 'undefined' && window.innerWidth < 1024) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="pointer-events-none fixed z-[9999] mix-blend-difference"
          animate={{
            x: mousePosition.x - 10,
            y: mousePosition.y - 10,
            scale: isPointer ? 1.5 : 1,
          }}
          transition={{
            type: 'spring',
            stiffness: 500,
            damping: 28,
            mass: 0.5,
          }}
        >
          <div className="h-5 w-5 rounded-full border-2 border-white bg-white/20 backdrop-blur-sm" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
