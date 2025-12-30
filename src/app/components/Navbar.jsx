'use client'
import React, { useRef, useState } from 'react'
import logo from '@/images/logo.jpeg'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Menu } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SplitText } from 'gsap/all'
import { usePathname } from 'next/navigation'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const pathName = usePathname();
    const navRef = useRef()
    // const handleClick = () => {
    //     const tl = gsap.timeline({defaults: {duration: 0.5, ease: 'power4.inOut'}})
    //     const navSplit = new SplitText('.link', {type: 'chars'})
    //     if(!isOpen) {
    //         tl.to(navRef.current, {
    //             translateX:  500, 
    //         })
    //     } else{
    //         tl.to(navRef.current, {
    //             translateX: 0, 
    //         })
    //     }
    //     setIsOpen(!isOpen)
    // }
  return (
    <div className='w-full py-3 px-2 md:px-20 shadow flex justify-between items-center fixed z-1 bg-[#064e3b]'>
        <div className="w-15 h-15 rounded-full overflow-hidden">
            <Image src={logo} width={1000} height={1000} alt='logo' className='w-full h-full' />
        </div>
        <ul ref={navRef} className={`flex md:flex-row flex-col md:text-black  text-white md:text-lg text-7xl gap-10 md:relative fixed w-full md:h-auto md:w-auto h-screen left-0 md:top-auto top-20 md:bg-transparent bg-black md:items-center md:translate-x-0 md:p-0 p-3 transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <li onClick={() => setIsOpen(false)} className={`relative ${pathName === '/' ? 'text-red-300' : 'text-white'}`}> <Link href={'/'}>Home</Link> 
                <Image src={logo} alt='logo' width={1000} height={1000} className={`w-3 absolute rounded-full left-1/2 -translate-x-1/2 ${pathName === '/' ? 'block' : 'hidden'}`} />
            </li>
            <li onClick={() => setIsOpen(false)} className={`relative ${pathName === '/about' ? 'text-red-300' : 'text-white'}`}> <Link href={'/about'}>About</Link> 
                <Image src={logo} alt='logo' width={1000} height={1000} className={`w-3 absolute rounded-full left-1/2 -translate-x-1/2 ${pathName === '/about' ? 'block' : 'hidden'}`} />
            </li>
            <li onClick={() => setIsOpen(false)} className={`relative ${pathName === '/contact' ? 'text-red-300' : 'text-white'}`}> <Link href={'/contact'}>Contact</Link> 
                <Image src={logo} alt='logo' width={1000} height={1000} className={`w-3 absolute rounded-full left-1/2 -translate-x-1/2 ${pathName === '/contact' ? 'block' : 'hidden'}`} />
            </li>
            <li onClick={() => setIsOpen(false)} className={`relative ${pathName === '/gallery' ? 'text-red-300' : 'text-white'}`}> <Link href={'/gallery'}>Gallery</Link> 
                <Image src={logo} alt='logo' width={1000} height={1000} className={`w-3 absolute rounded-full left-1/2 -translate-x-1/2 ${pathName === '/gallery' ? 'block' : 'hidden'}`} />
            </li>
            <li onClick={() => setIsOpen(false)} className={`relative ${pathName === '/sermons' ? 'text-red-300' : 'text-white'}`}> <Link href={'/sermons'}>Sermons</Link> 
                <Image src={logo} alt='logo' width={1000} height={1000} className={`w-3 absolute rounded-full left-1/2 -translate-x-1/2 ${pathName === '/sermons' ? 'block' : 'hidden'}`} />
            </li>
        </ul>
        <Menu onClick={() => setIsOpen(!isOpen)} size={30}  strokeWidth={1} className='md:hidden block text-white' />
    </div>
  )
}

export default Navbar