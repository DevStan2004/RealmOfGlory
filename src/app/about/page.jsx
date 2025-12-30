import React from 'react'
import GlobalContainer from '../components/GlobalContainer'
import FATHER from '@/images/FATHER.jpg'
import Image from 'next/image'

const page = () => {
  return (
    <GlobalContainer>
        <div className="relative grid md:grid-cols-2 py-30 items-center h-[45rem]">
            <div className="w-full h-1/2 absolute bottom-20 rounded-xl left-1/2 -translate-x-1/2 bg-black/20 hidden md:block"></div>
            <Image src={FATHER} alt='father' width={1000} height={1000} className='md:w-[80%] rounded-xl relative' />
            <div className="w-full h-full bg-white relative rounded-3xl p-3 flex flex-col gap-5">
                <h1 className='text-3xl font-bold'>ABOUT US</h1>
                <p>Real of Glory International Church, with the founding name Chapel of glory International Church, was founded in 1990 by Pastors Sam and Grace Aiyedogbon n Isolo, Lagos, Nigeria. Since then it has grown to national and international prominence with centres across country - Abuja, Calabar, Ogoja, Uyo, Eket, Owerri Kogi, Jos, PortHarcourt, Onitsha, Lekki, Ikotun, Egan and Surulere. It is a vibrant and a committed family of believers that are established on the truth of God's word. Realm of Glory is a mission minded ministry involved in mission works across Nigeria, West and Central Africa, and also establishing campus ministries in higher institutions of learning. The church also has orphanages in Lagos and Abuja.</p>
            </div>
        </div>
        <div className="relative clip w-full grid md:grid-cols-3 gap-3 mt-30">
            <div className="flex flex-col gap-5 bg-white shadow-lg py-5 rounded-3xl">
                <div className="flex justify-center items-center overflow-hidden">
                    <h1 className='text-center text-black text-3xl font-bold h1'>OUR VISION</h1>
                </div>
                <p className='text-center text-black font-light text-xl paragraph'>To see the life of every one that steps into the church transformed by the teaching of the word of God and the power of the Holy Spirit, that they may become agent of transformation in the society, hence our motto, ...transform life, transformed society.</p>
            </div>
            <div className="flex flex-col gap-5 bg-white shadow-lg py-5 rounded-3xl">
                <div className="flex justify-center items-center overflow-hidden">
                    <h1 className='text-center text-black text-3xl font-bold h1'>OUR MISSION</h1>
                </div>
                <p className='text-center text-black font-light text-xl paragraph'>To honour God and advance his Kingdom through church planting, campus/youth ministries world missions. </p>
            </div>
            <div className="flex flex-col gap-5 bg-white shadow-lg py-5 rounded-3xl">
                <div className="flex justify-center items-center overflow-hidden">
                    <h1 className='text-center text-black text-3xl font-bold h1'>OUR MANDATE</h1>
                </div>
                <p className='text-center text-black font-light text-xl paragraph'>As given by the Lord Jesus to His servant, "Go and teach my people the way of righteousness of God, "...that they may be called the oaks of righteousness, the planting of the LORD that he may be glorified." Isaiah 61:3</p>
            </div>
        </div>
        <div className="flex flex-col gap-10 py-30">
            <h3 className='text-3xl font-bold'>Our Core Values</h3>
            <p className='text-xl'><span className='font-bold text-2xl'>Lordship:</span> <br /> We acknowledge Christ Jesus as the Lord and Saviour and believe that complete submission to His will is the starting point of the Christian faith and foundation of all spiritual growth.</p>
            <p className='text-xl'><span className='font-bold text-2xl'>Evangelism:</span> <br /> In Obedience to the Great Commission, we seek to plant churches primarily through evangelism by reaching out to the lost with the light of the gospel of the Lord Jesus.</p>
            <p className='text-xl'><span className='font-bold text-2xl'>Discipleship:</span> <br /> In commitment to the mandate of the Lord Jesus: "...go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, and teaching them to observe all things that i have commanded you..." (Matt 28:19-20), we give priority to strategic training of converts to become disciples, mature and ready to make disciple of others. We believe discipleship is the first step to leadership.</p>
            <p className='text-xl'><span className='font-bold text-2xl'>Leadership:</span> <br /> We have the mandate to raise agents of transformation, therefore we give priority to leadership training and spiritual/personal development, and deliberately create opportunities for young people to express themselves and develop their gifts, thereby preparing them for leadership in all sphere of life.</p>
            <p className='text-xl'><span className='font-bold text-2xl'>Spiritual Family:</span> <br /> We are called to be a spiritual family, and for this reason, we choose to walk in life covenant relationship of love, respect and unity.</p>
        </div>
    </GlobalContainer>
  )
}

export default page