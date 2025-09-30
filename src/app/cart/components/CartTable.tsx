import React from 'react'
import CartItem from './CartItem'
import { Button } from '@/components/ui/button'

const CartTable = () => {
  return (
    <section className='space-y-6'>
    <table className='w-full space-y-6'>
      <thead className='w-ful h-full mb-10 shadow-md shadow-cyan-600 py-6 px-10'>
        <tr className=' w-full h-full'>
          <th className='text-start py-6 px-10'>Product</th>
          <th className='text-start  py-6 px-10'>Price</th>
          <th className='text-start  py-6 px-10'>Quantity</th>
          <th className='text-start  py-6 px-10'>Subtotal</th>
        </tr>
      </thead>
      <tbody>
        <CartItem/>
      </tbody>
    </table>
    <div className='flex justify-between items-center'>
      <Button className='px-12 py-6  border'>Return To Shop</Button>
      <Button className='px-12 py-6  border'>Update Cart</Button>
    </div>
    </section>
  )
}

export default CartTable