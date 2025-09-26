import React from 'react'
import { Link } from "react-router-dom";

export default function DetailsHeader() {
  return (
    <div className='container py-10 flex flex-col gap-8 lg:gap-0 lg:flex-row items-start lg:items-center '>
        <div className='w-full lg:w-1/3 flex gap-2 lg:gap-4 2xl:gap-8 text-[min(2.5vw,15px)]'>
            <Link to="/">
            <p className='text-[#b0b0b0]'>Home</p>
            </Link>
            
            <p className='text-[#b0b0b0]'>/</p>
            <p className='text-[#152c5b]'>Hotel Details</p>
        </div>

        <div className=' w-full lg:w-2/3 flex flex-col justify-center items-center mx-auto lg:mx-0 '>
        <div className='mr-0 lg:mr-auto flex flex-col justify-center items-center '>
            <h1 className='text-[min(7vw,43px)] text-[#152c5b] font-[700]'>Blue Origin Fams</h1>
            <p className='text-[#b0b0b0] text-[min(4vw,23px)]'>Galle, Sri Lanka</p>
        </div>
        </div>
    </div>
  )
}
