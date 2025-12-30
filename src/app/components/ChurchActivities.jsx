'use client'
import React from 'react'
import GlobalContainer from './GlobalContainer'
import Image from 'next/image'
import logo from '@/images/logo.jpeg'
import { motion } from 'framer-motion'
const ChurchActivities = () => {
  return (
    <div className='mb-20'>
        <GlobalContainer className="hidden md:grid md:grid-cols-3 gap-5 activities overflow-hidden">
            <motion.div
                initial={{
                    x: 500
                }}
                whileInView={{
                    x: 0, 
                    transition: {
                        duration: 0.3,
                    }
                }}
                viewport={{once: true, amount: 0.3}}
            className="w-full bg-[#064e3b] rounded-xl h-96 relative flex flex-col items-center justify-center">
                <svg className='absolute -top-1 -right-[0.5px] -scale-100 w-96' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path fill="#ecf6ec" fillOpacity="1" d="M0,224L48,192C96,160,192,96,288,90.7C384,85,480,139,576,165.3C672,192,768,192,864,186.7C960,181,1056,171,1152,170.7C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
                <h1 className='text-white font-bold text-3xl'>TUESDAY</h1>
                <p className="text-xl text-white">Power House Meeting</p>
                <p className="text-xl text-white">06:00pm</p>
                <Image src={logo} width={1000} height={1000} alt='logo' className='w-40 h-40 rounded-full absolute -bottom-5 -right-5 animate-spin-slow' />
            </motion.div>
            <motion.div 
                initial={{
                    x: 300
                }}
                whileInView={{
                    x: 0, 
                    transition: {
                        duration: 0.3, 
                        delay: 0.3
                    }
                }}
                viewport={{once: true, amount: 0.3}}
            className="w-full bg-[#064e3b] rounded-xl h-96 relative flex flex-col items-center justify-center">
                <svg className='absolute -top-1 -right-[0.5px] -scale-100 w-96' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path fill="#ecf6ec" fillOpacity="1" d="M0,224L48,192C96,160,192,96,288,90.7C384,85,480,139,576,165.3C672,192,768,192,864,186.7C960,181,1056,171,1152,170.7C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
                <h1 className='text-white font-bold text-3xl'>WEDNESDAY</h1>
                <p className="text-xl text-white">HolyGhost Activation Service</p>
                <p className="text-xl text-white">06:00pm</p>
                <Image src={logo} width={1000} height={1000} alt='logo' className='w-40 h-40 rounded-full absolute -bottom-5 -right-5 animate-spin-slow' />
            </motion.div>
            <motion.div 
                initial={{
                    x: 200
                }}
                whileInView={{
                    x: 0, 
                    transition: {
                        duration: 0.3,
                        delay: 0.4 
                    }
                }}
                viewport={{once: true, amount: 0.3}}
            className="w-full bg-[#064e3b] rounded-xl h-96 relative flex flex-col items-center justify-center">
                <svg className='absolute -top-1 -right-[0.5px] -scale-100 w-96' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path fill="#ecf6ec" fillOpacity="1" d="M0,224L48,192C96,160,192,96,288,90.7C384,85,480,139,576,165.3C672,192,768,192,864,186.7C960,181,1056,171,1152,170.7C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
                <h1 className='text-white font-bold text-3xl'>SUNDAY</h1>
                <p className="text-xl text-white">Supernatural HolyGhost Service</p>
                <p className="text-xl text-white">09:00am</p>
                <Image src={logo} width={1000} height={1000} alt='logo' className='w-40 h-40 rounded-full absolute -bottom-5 -right-5 animate-spin-slow' />
            </motion.div>
        </GlobalContainer>
        <GlobalContainer className="grid md:hidden grid-cols-1 gap-5">
            <div
            className="w-full bg-[#064e3b] rounded-xl h-96 relative flex flex-col items-center justify-center">
                <h1 className='text-white font-bold text-3xl'>TUESDAY</h1>
                <p className="text-xl text-white">Power House Meeting</p>
                <p className="text-xl text-white">06:00pm</p>
                <Image src={logo} width={1000} height={1000} alt='logo' className='w-40 h-40 rounded-full absolute -bottom-5 -right-5 animate-spin-slow' />
            </div>
            <div 
            className="w-full bg-[#064e3b] rounded-xl h-96 relative flex flex-col items-center justify-center">
                <h1 className='text-white font-bold text-3xl'>WEDNESDAY</h1>
                <p className="text-xl text-white">HolyGhost Activation Service</p>
                <p className="text-xl text-white">06:00pm</p>
                <Image src={logo} width={1000} height={1000} alt='logo' className='w-40 h-40 rounded-full absolute -bottom-5 -right-5 animate-spin-slow' />
            </div>
            <div 
            className="w-full bg-[#064e3b] rounded-xl h-96 relative flex flex-col items-center justify-center">
                <h1 className='text-white font-bold text-3xl'>SUNDAY</h1>
                <p className="text-xl text-white">Supernatural HolyGhost Service</p>
                <p className="text-xl text-white">09:00am</p>
                <Image src={logo} width={1000} height={1000} alt='logo' className='w-40 h-40 rounded-full absolute -bottom-5 -right-5 animate-spin-slow' />
            </div>
        </GlobalContainer>
    </div>
  )
}

export default ChurchActivities