import { TruckIcon } from 'lucide-react'
import React from 'react'

const Service = () => {
  return (
    <div className='space-y-6 flex flex-col items-center'>
        <div className='size-20  rounded-full bg-secondary flex items-center justify-center'>
            <div className='size-15 rounded-full flex items-center justify-center bg-black text-white'>

            <TruckIcon className='size-10'/>
            </div>
        </div>
        <div className='space-y-2'>
            <h3 className='text-lg font-semibold'>FREE AND FAST DELIVERY</h3>
            <p className='text-sm'>Free delivery for all orders over $140</p>
        </div>
    </div>
  )
}

export default Service