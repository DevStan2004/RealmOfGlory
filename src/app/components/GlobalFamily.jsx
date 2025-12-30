'use client'

import React, { useRef } from 'react'
import GlobalContainer from './GlobalContainer'
import { useGSAP } from '@gsap/react'
import { SplitText, ScrollTrigger } from 'gsap/all'
import gsap from 'gsap'
import Image from 'next/image'
import logo from '@/images/logo.jpeg'
gsap.registerPlugin(SplitText, ScrollTrigger)
const GlobalFamily = () => {
    const containerRef = useRef();
    useGSAP(() => {
        const splitText = new SplitText('.h1', {type: "chars"});
        const paragraph = new SplitText('.paragraph', {type: "words"});

        gsap.from(splitText.chars, {
            y: 100,
            stagger: 0.05,
            duration: 0.5,
            ease: 'elastic.inOut',
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
            }
        })

        gsap.from(paragraph.words, {
            opacity: 0, 
            stagger: 0.05,
            duration: 2,
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top bottom',
            }
        })

        return () => splitText.revert();
    }, {scope: containerRef})
    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.clip', 
                start: 'top top',
                end: '+=20000',
                scrub: true, 
                pin: true, 
            }
        })
        tl.to('.clip', {
            clipPath: "circle(70.7% at 50% 50%)",
            backgroundColor: '#064e3b',
            ease: 'power4.inOut',
        }).from('.logo', {
            opacity: 0, 
        }).to('.logo', {
            opacity: 1, 
            rotate: 360,
            scale: 2, 
            duration: 5, 
            ease: 'power4.inOut'
        }).to('.logo', {
            opacity: 0, 
            duration: 5, 
            ease: 'power4.inOut'
        }).from('.contain', {
            yPercent: 100,
            opacity: 0,
            duration: 0.5, 
            stagger: 2,
            ease: "power.inOut"
        }).to('.container', {
            yPercent: 50, 
            opacity: 1,
            stagger: 2,
            ease: "power.inOut"
        }).to('.contain', {
            yPercent: 100, 
            opacity: 0, 
            stagger: 2, 
            ease: 'power1.inOut'
        }).to('.clip', {
            clipPath: "circle(0.4% at 50% 50%)",
            backgroundColor: '#00800013', 
            duration: 5, 
            ease: "power4.inOut"
        })
    })
  return (
    <>
        <GlobalContainer ref={containerRef} className="flex flex-col gap-5" >
            <div className="flex flex-col gap-5 p-3 bg-[#064e3b] py-5 rounded-3xl">
                <div className="flex justify-center items-center overflow-hidden">
                    <h1 className='text-center text-white md:text-5xl text-3xl font-bold h1'>OUR GLOBAL FAMILY</h1>
                </div>
                <p className='text-center text-white font-light md:text-xl paragraph'>We are a member of the Every Nation Family of Churches, an international organization of non-denominational Christian Churches in over 60 nations with a goal of reaching every nation in our generation with Gospel. Realm of Glory is the Regional coordinating church for the organization in Africa.</p>
            </div>
        </GlobalContainer>
        <div className="relative overflow-hidden clip h-screen w-full md:p-10 flex justify-center items-center">
            <Image src={logo} width={1000} height={1000} alt='logo' className='w-30 h-30 logo rounded-full' />
            <div className="flex flex-col gap-5 bg-white shadow-lg py-5 rounded-3xl absolute top-1/2 -translate-y-1/2 contain md:w-1/2 h-[15rem]">
                <div className="flex justify-center items-center overflow-hidden">
                    <h1 className='text-center text-black text-3xl font-bold h1'>OUR VISION</h1>
                </div>
                <p className='text-center text-black font-light text-xl paragraph'>To see the life of every one that steps into the church transformed by the teaching of the word of God and the power of the Holy Spirit, that they may become agent of transformation in the society, hence our motto, ...transform life, transformed society.</p>
            </div>
            <div className="flex flex-col gap-5 bg-white shadow-lg py-5 rounded-3xl absolute top-1/2 -translate-y-1/2 contain md:w-1/2 h-[15rem]">
                <div className="flex justify-center items-center overflow-hidden">
                    <h1 className='text-center text-black text-3xl font-bold h1'>OUR MISSION</h1>
                </div>
                <p className='text-center text-black font-light text-xl paragraph'>To honour God and advance his Kingdom through church planting, campus/youth ministries world missions. </p>
            </div>
            <div className="flex flex-col gap-5 bg-white shadow-lg py-5 rounded-3xl absolute top-1/2 -translate-y-1/2 contain md:w-1/2 h-[15rem]">
                <div className="flex justify-center items-center overflow-hidden">
                    <h1 className='text-center text-black text-3xl font-bold h1'>OUR MANDATE</h1>
                </div>
                <p className='text-center text-black font-light text-xl paragraph'>As given by the Lord Jesus to His servant, "Go and teach my people the way of righteousness of God, "...that they may be called the oaks of righteousness, the planting of the LORD that he may be glorified." Isaiah 61:3</p>
            </div>
        </div>
    </>
  )
}

export default GlobalFamily