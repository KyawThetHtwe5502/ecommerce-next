import Image from 'next/image'
import React from 'react'
import TV from '../../../../public/images/TV.png'
import { Input } from '@/components/ui/input'
const CartItem = () => {
  return (
<tr className='shadow-md shadow-cyan-600'>
          <td className='flex items-center gap-3  py-6 px-10'>
            <Image src={TV} alt='Product 1' width={50} height={50} />
            <span>LCD Monitor</span>
          </td>
          <td className=' py-6 px-10'>$650</td>
          <td className=' py-6 px-10'>
            <Input type='number' className='w-20 h-11 focus-visible:ring-0 ' />
          </td>
          <td className=' py-6 px-10'>$650</td>
        </tr>  )
}

export default CartItem