import React from 'react'

export default function DetailsOne() {
  return (
    <div className='container grid grid-cols-1 xl:grid-cols-[60%_40%] grid-rows-1 gap-4  xl:h-[650px] my-4'>
        <div className='lg:row-span-2 w-full h-full'>
            <img src="Rectangle 5.png" alt="" className='w-full h-[200px] sm:h-[300px] xl:h-full object-cover rounded-[20px]' />
        </div>
        <div className='w-full' >
            <img src="Rectangle 6.png" alt="" className='w-full h-[200px] sm:h-[300px] md:h-[400] object-cover rounded-[20px]'/>
        </div>
        <div className='w-full'>
            <img src="Rectangle 6 (1).png" alt="" className='w-full h-[200px] sm:h-[300px] md:h-[450] object-cover rounded-[20px]'/>
        </div>
    </div>
  )
}
