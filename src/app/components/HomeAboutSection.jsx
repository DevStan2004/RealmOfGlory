import React from 'react'
import GlobalContainer from './GlobalContainer'
import FATHER from '@/images/FATHER.jpg'
import Image from 'next/image'

const HomeAboutSection = () => {
  return (
    <GlobalContainer className={'py-10 grid md:grid-cols-2 grid-cols-1 items-center gap-5'}>
        <div className="flex flex-col gap-5">
            <h2 className='text-4xl font-bold'>A Place Where Heaven Meets Earth</h2>
            <p>Welcome to Realm of Glory. We are a vibrant community dedicated to experiencing the fullness of God’s presence and reflecting His glory in our daily lives. Whether you are seeking answers, looking for a home, or needing a fresh encounter with the Holy Spirit, there is a place here for you. Join us as we grow together in faith, love, and purpose.</p>
        </div>
        <Image src={FATHER} width={1000} height={1000} alt='logo' className='rounded-xl' />
    </GlobalContainer>
  )
}

export default HomeAboutSection