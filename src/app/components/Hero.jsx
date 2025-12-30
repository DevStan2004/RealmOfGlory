'use client'
import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import GlobalContainer from './GlobalContainer'
import welcome from '@/images/welcome.jpg'
import prayer from '@/images/prayer.jpg'
import choir from '@/images/choir.jpg'
import children from '@/images/children.jpg'
import photo from '@/images/photo.jpg'
import photo1 from '@/images/photo1.jpg'
import photo2 from '@/images/photo2.jpg'
import photo3 from '@/images/photo3.jpg'
import photo4 from '@/images/photo4.jpg'
import Image from 'next/image'
import logo from '@/images/logo.jpeg'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

const Hero = () => {
    const [active, setActive] = useState(0)
    const images = [welcome, prayer, choir, children, photo, photo1, photo2, photo3, photo4];
    useEffect(() => {
        const interval = setInterval(() => {
            setActive((prev) => (prev + 1) % images.length)
        }, 10000)
        return () => clearInterval(interval)
    }, [images.length])

  return (
    <div className='w-full h-screen overflow-hidden'>
        <AnimatePresence>
            <motion.div
                key={active} // This key is what triggers the fade
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }} // This is your fade speed
                className="absolute inset-0 w-full h-full"
            >
                <Image 
                    src={images[active]} 
                    alt="Hero" 
                    fill 
                    className='object-cover'
                    priority 
                />
            </motion.div>
        </AnimatePresence>
        <GlobalContainer className={'bg-black/80 relative w-full h-full flex items-center flex-col justify-center gap-3'}>
            <div className="flex flex-col gap-3 items-center">                
                <motion.h1
                    initial={{ fontWeight: 800 }} // Starting weight (Bold)
                    whileHover={{ 
                        fontWeight: 200,            // Target weight (Extra Light)
                        transition: { duration: 0.4, ease: "easeInOut" } 
                    }}
                className='md:text-[8rem] text-5xl md:leading-30 tracking-widest text-center cursor-pointer text-white'>REALM OF <span className='text-red-800'>GLORY</span></motion.h1>
                <p className='md:text-xl md:px-40 px-2 text-white text-center'>Experience the transformative power of God’s presence. <br /> A place where heaven meets earth and lives are changed forever.</p>
                <button className='cursor-pointer bg-[#064e3b] text-white py-2 px-20 rounded-full'>Join Us</button>
            </div>
            <Image src={logo} width={1000} height={1000} alt='logo' className='md:w-100 md:h-100 w-70 h-70 mx-auto animate-spin-slow rounded-full absolute -bottom-30 -right-30' />
        </GlobalContainer>
    </div>
  )
}

export default Hero