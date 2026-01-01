import React from 'react'
import GlobalContainer from '../components/GlobalContainer'
import { Mail, Map, MapPin, Phone } from 'lucide-react'

const page = () => {
  return (
    <GlobalContainer className="py-30 overflow-x-hidden">
        <div className="grid w-full md:grid-cols-2 relative gap-3 justify-items-center">
            <div className="grid md:grid-cols-2 gap-4">
                <div className="w-full h-60 bg-white shadow-lg flex flex-col gap-5 items-center p-5">
                    <div className="flex flex-col items-center">
                        <MapPin size={40} strokeWidth={1} />
                        <p className="font-bold text-2xl">Locate Us</p>
                    </div>
                    <p className='text-lg text-center'>No. 10b Umuriya, off Old Bank Road, Ogoja</p>
                </div>
                <div className="w-full h-60 bg-white shadow-lg flex flex-col gap-5 items-center p-5">
                    <div className="flex flex-col items-center">
                        <Phone size={40} strokeWidth={1} />
                        <p className="font-bold text-2xl">Phone Number</p>
                    </div>
                    <p className='text-lg text-center'>+234 706 943 2543</p>
                </div>
                <div className="w-full h-60 bg-white shadow-lg flex flex-col gap-5 items-center p-5">
                    <div className="flex flex-col items-center">
                        <Mail size={40} strokeWidth={1} />
                        <p className="font-bold text-2xl">Email Us</p>
                    </div>
                    <p className='text-lg text-center'>stanleyatabiishabor@gmail.com</p>
                </div>
            </div>
            <div className="bg-[#064e3b] md:w-1/2 w-full md:h-full h-[25rem] right-0 bottom-0 absolute"></div>
            <form action="" className='flex flex-col items-center w-full p-5 gap-5 relative'>
                <h1 className='md:text-7xl text-3xl font-bold text-white'>Contact Us</h1>
                <input type="text" placeholder='Enter your Name' className='p-3 bg-white w-full' />
                <input type="text" placeholder='Enter a valid email address' className='p-3 bg-white w-full' />
                <textarea name="" id="" rows={5} className='w-full bg-white w-full'></textarea>
                <button className='bg-white py-2 w-full rounded-lg cursor-pointer'>Submit</button>
            </form>
        </div>
    </GlobalContainer>
  )
}

export default page