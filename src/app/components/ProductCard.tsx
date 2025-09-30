import Image from 'next/image'
import React from 'react'
import gamepad from '../../../public/images/gamepad.png'
import { Badge } from '@/components/ui/badge'
import { Eye, Heart, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
const ProductCard = () => {
  return (
    <div className='space-y-4'>
        <div className='relative group p-22 flex justify-center items-center bg-secondary rounded-sm overflow-hidden'>
            <Image src={gamepad} alt='Product 1' width={172} height={152}/>
            <Badge className='absolute top-3 left-3 bg-secondary2 text-white' >-40%</Badge>
            <div className='absolute top-3 right-3 space-y-2'>
                <span className='w-[34px] h-[34px] flex justify-center items-center bg-white rounded-full'>
                    <Heart className='w-4 '/>
                </span>
                <span className='w-[34px] h-[34px] flex justify-center items-center bg-white rounded-full'>
                    <Eye className='w-5'/>
                </span>
            </div>
            <Button className='absolute rounded-none group-hover:bottom-0 group-hover:opacity-100 duration-200 transition-transform -bottom-full opacity-0 bg-black text-white w-full'>Add To Cart</Button>
        </div>
        <div className='space-y-2'>
            <h3>HAVIT HV-G92 Gamepad</h3>
            <div className='flex items-center gap-3'>
                <span className='text-secondary2 font-medium'>$120</span>
                <span className='line-through font-medium'>$1160</span>
            
            </div>
            <div>
                <Star/>
            </div>
        </div>
    </div>
  )
}

export default ProductCard