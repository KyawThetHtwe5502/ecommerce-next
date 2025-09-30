import Image from 'next/image'
import React from 'react'
import gamepad from '../../../../public/blue-gaming-controller-angle-view.jpg'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BiTrash } from 'react-icons/bi'
import { useAppDispatch, useAppSelector } from '@/app/hooks/hooks'
const WishlistCard = () => {
    const wishlist = useAppSelector((state) => state.wishlist);
    const dispatch = useAppDispatch();
  return (
    <div className='space-y-4'>
        <div className='relative group p-22 flex justify-center items-center bg-secondary rounded-sm overflow-hidden'>
            <Image src={gamepad} alt='Product 1' width={172} height={152}/>
            <Badge className='absolute top-3 left-3 bg-secondary2 text-white' >-40%</Badge>
            <div className='absolute top-3 right-3 space-y-2'>
                <button onClick={() => dispatch(id)} className='w-[34px] h-[34px] flex justify-center items-center bg-white rounded-full'>
                    <BiTrash className='w-4 '/>
                </button>
                
            </div>
            <Button className='absolute rounded-none group-hover:bottom-0 group-hover:opacity-100 duration-200 transition-transform -bottom-full opacity-0 bg-black text-white w-full'>Add To Cart</Button>
        </div>
        <div className='space-y-2'>
            <h3>HAVIT HV-G92 Gamepad</h3>
            <div className='flex items-center gap-3'>
                <span className='text-secondary2 font-medium'>$120</span>
                <span className='line-through font-medium'>$1160</span>
            
            </div>
        </div>
    </div>
  )
}

export default WishlistCard