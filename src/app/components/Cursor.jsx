'use client'
import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const Cursor = () => {
    const [isHovering, setIsHovering] = useState(false)
    
    // Smooth motion values
    const mouseX = useMotionValue(-100)
    const mouseY = useMotionValue(-100)
    const x = useSpring(mouseX, { stiffness: 1000, damping: 50 })
    const y = useSpring(mouseY, { stiffness: 1000, damping: 50 })

    useEffect(() => {
        // Update Position
        const handleMove = (e) => {
            mouseX.set(e.clientX)
            mouseY.set(e.clientY)
        }

        // Update Hover State
        const handleOver = (e) => {
            // Check if the element or its parent is a button, link, or has cursor-pointer
            const target = e.target;
            const style = window.getComputedStyle(target).cursor;
            
            if (target.closest('a') || target.closest('button') || style === 'pointer') {
                setIsHovering(true)
            } else {
                setIsHovering(false)
            }
        }

        window.addEventListener('mousemove', handleMove)
        window.addEventListener('mouseover', handleOver) // This detects the hover more accurately

        return () => {
            window.removeEventListener('mousemove', handleMove)
            window.removeEventListener('mouseover', handleOver)
        }
    }, [mouseX, mouseY])

    return (
        <motion.div
            className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full flex justify-center items-center mix-blend-difference bg-white"
            style={{
                x,
                y,
                translateX: '-50%',
                translateY: '-50%',
                // Use animate instead of style for width/height for smoother transitions
            }}
            animate={{
                width: isHovering ? 80 : 20,
                height: isHovering ? 80 : 20,
                backgroundColor: isHovering ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0.8)',
            }}
            transition={{ type: 'spring', stiffness: 250, damping: 25 }}
        />
    )
}

export default Cursor