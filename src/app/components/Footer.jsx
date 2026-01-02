import React from 'react'
import GlobalContainer from './GlobalContainer'
import Image from 'next/image'
import logo from '@/images/logo.jpeg'
import Link from 'next/link'

const Footer = () => {
  return (
    <GlobalContainer>
        <div className='py-3 shadow flex justify-between md:flex-row flex-col items-start p-3 rounded-xl'>
            <div className="flex flex-col gap-3">
                <Image src={logo} alt='logo' width={1000} height={1000} className='w-20 rounded-full' />
                <p>Experience the transformative power of God’s presence. <br /> A place where heaven meets earth and lives are changed forever.</p>
            </div>
            <div className="flex flex-col gap-3">
                <h1 className='font-bold text-2xl'>Links</h1>
                <Link href={'/'}>Home</Link>
                <Link href={'/about'}>About Us</Link>
                <Link href={'/contact'}>Contact Us</Link>
                <Link href={'/sermons'}>Sermons</Link>
            </div>
            <div className="flex flex-col gap-3">
                <h1 className='font-bold text-2xl'>Contact Us</h1>
                <p>Realm of Glory Church</p>
                <p>No. 3b Umuriya, Off Old Bank Road, Igoli Ogoja</p>
                <p>Email: info@realmofglory.org</p>
            </div>
        </div>
        <p className='text-sm p-2'>&copy; 2025 Realm of Glory. All rights reserved.</p>
    </GlobalContainer>
  )
}

export default Footer