'use client'
import { Pause, Play, Download } from 'lucide-react';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react'

const AudioComponent = ({audio}) => {
    const [play, setPlay] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const audioRef = useRef(null)
    const handleMetaData = () => {
        if(audioRef.current) {
            setDuration(audioRef.current.duration)
        }
    }

    useEffect(() => {
        if (audioRef.current && audioRef.current?.duration) {
            setDuration(audioRef.current.duration);
        }        
    }, [audioRef]);

    useEffect(() => {
        let interval;
        if (play) {
            interval = setInterval(() => {
                if (audioRef.current) {
                    setCurrentTime(audioRef.current.currentTime);
                }
            }, 500); // Update every half second
        } else {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [play]);

    const finishedPlaying = () => {
        setDuration(0);
        setCurrentTime(0);
        setPlay(false);
    }
    
    const handleChange = (e) => {
        const value = parseFloat(e.target.value);
        audioRef.current.currentTime = value;
        setCurrentTime(value);
    }

    const handleUpdate = () => {
        if(audioRef.current) {
            setCurrentTime(audioRef.current.currentTime)
        }
    }
    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = audio.file;
        link.download = `${audio.title}.mp3`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    
  return (
    <div className="rounded-2xl w-full overflow-hidden shadow-lg">
        <Image src={audio.image} width={1000} height={1000} alt='FATHER' className='w-full' />
        <div className="flex items-center justify-between p-3">
            {audio.title.length <= 20 ? (
                <p>{audio.title}</p>
            ) : (
                <marquee>{audio.title}</marquee>
            )}
            {play ? (
                <Pause onClick={() => {setPlay(false), audioRef.current.pause()}} size={30} strokeWidth={1} />
            ) : (
                <Play onClick={() => {setPlay(true), audioRef.current.play()}} size={30} strokeWidth={1} />
            )}
            <audio key={audio.file} onEnded={finishedPlaying} onTimeUpdate={handleUpdate} onLoadedMetadata={handleMetaData} ref={audioRef} src={audio.file}></audio>
        </div>
        <div className="flex items-center gap-3 p-3">
            <input step={'any'} suppressHydrationWarning min='0' max={duration || 0} value={currentTime || 0} onChange={handleChange} type="range" className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black
            [&::-webkit-slider-thumb]:appearance-none 
            [&::-webkit-slider-thumb]:w-4 
            [&::-webkit-slider-thumb]:h-4 
            [&::-webkit-slider-thumb]:rounded-full 
            [&::-webkit-slider-thumb]:bg-black
            [&::-moz-range-thumb]:w-4
            [&::-moz-range-thumb]:h-4
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:bg-black
            [&::-moz-range-thumb]:border-0"
            />
            <p>{Math.floor(currentTime / 60)}:{Math.floor(currentTime % 60).toString().padStart(2, '0')}</p>
        </div>
        <div className="flex justify-center items-center pb-3">
            <Download onClick={handleDownload} className='cursor-pointer' />
        </div>
    </div>
  )
}

export default AudioComponent