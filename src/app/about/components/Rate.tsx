import { Card } from '@/components/ui/card'
import React from 'react'
                import { BsShop } from "react-icons/bs";

const Rate = () => {
  return (
    <section className=' flex items-center justify-between gap-8'>
        <Card className='flex items-center justify-center w-full hover:bg-[#DB4444] hover:text-white group duration-200 transition-colors'>
            <div className='flex flex-col gap-6 items-center justify-center '>
            <div className='size-20 flex items-center justify-center bg-secondary rounded-full'>
            <span className='p-3 bg-black group-hover:bg-white group-hover:text-black duration-200 transition-colors rounded-full text-white'>
                <BsShop size={40}/>
            </span>
            </div>
            <div className='text-center space-y-3'>
                <h3 className='text-3xl font-bold'>10.5k </h3>
                <p>Sallers active our site</p>
            </div>
            </div>
        </Card>
        <Card className='flex items-center justify-center w-full hover:bg-[#DB4444] hover:text-white group duration-200 transition-colors'>
                        <div className='flex flex-col gap-6  items-center justify-center'>

            <div className='size-20 flex items-center justify-center bg-secondary rounded-full'>
            <span className='p-3 bg-black rounded-full text-white group-hover:bg-white group-hover:text-black duration-200 transition-colors'>
                <BsShop size={40}/>
            </span>
            </div>
            <div className='text-center space-y-3'>
                <h3 className='text-3xl font-bold'>10.5k </h3>
                <p>Sallers active our site</p>
            </div>
            </div>
        </Card>
        <Card className='flex items-center justify-center w-full hover:bg-[#DB4444] hover:text-white group duration-200 transition-colors'>
                        <div className='flex flex-col gap-6 items-center justify-center'>

            <div className='size-20 flex items-center justify-center bg-secondary rounded-full'>
            <span className='p-3 bg-black rounded-full text-white group-hover:bg-white group-hover:text-black duration-200 transition-colors'>
                <BsShop size={40}/>
            </span>
            </div>
            <div className='text-center space-y-3'>
                <h3 className='text-3xl font-bold'>10.5k </h3>
                <p>Sallers active our site</p>
            </div>
            </div>
        </Card>
        <Card className='flex items-center justify-center w-full hover:bg-[#DB4444] hover:text-white group duration-200 transition-colors'>
                        <div className='flex flex-col gap-6 items-center justify-center'>

            <div className='size-20 flex items-center justify-center bg-secondary rounded-full'>
            <span className='p-3 bg-black rounded-full text-white group-hover:bg-white group-hover:text-black duration-200 transition-colors'>
                <BsShop size={40}/>
            </span>
            </div>
            <div className='text-center space-y-3'>
                <h3 className='text-3xl font-bold'>10.5k </h3>
                <p>Sallers active our site</p>
            </div>
            </div>
        </Card>
    </section>
  )
}

export default Rate