'use client'
import GlobalContainer from '../components/GlobalContainer'
import { audios } from '../constants'
import AudioComponent from '../components/AudioComponent'
import { useEffect, useState } from 'react'

const page = () => {
  const [value, setValue] = useState('');
  const [saveSearchedAudios, setSaveSearchedAudios] = useState([]);
  useEffect(() => {
    if(!value) return;
    const filteredAudios = audios.filter(audio => audio.title.toLowerCase().includes(value.toLowerCase()));
    setSaveSearchedAudios(filteredAudios);
  }, [value])
  return (
    <GlobalContainer className='py-30 w-full overflow-x-hidden'>
      <div className="md:ms-auto border mb-10 w-full outline-none rounded-xl w-150 flex items-center border-[#064e3b]">
        <input onChange={(e) => setValue(e.target.value)} type="search" className='p-2 w-full outline-none' placeholder='search messages...' />
        <button className='bg-[#064e3b] text-white p-2 rounded-lg'>Search</button>
      </div>
      {value && saveSearchedAudios && saveSearchedAudios.length > 0 ? (
        <div className="grid md:grid-cols-4 gap-5 grid-cols-2 w-full">
            {saveSearchedAudios.map((audio, index) => (
                <AudioComponent key={index} audio={audio} />
            ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-4 gap-5 grid-cols-2 w-full">
            {audios.map((audio, index) => (
                <AudioComponent key={index} audio={audio} />
            ))}
        </div>
      )}
    </GlobalContainer>
  )
}

export default page