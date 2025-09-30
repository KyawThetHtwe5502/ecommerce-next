import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import React from 'react'

const Checkout = () => {
  return (
    <section className='flex justify-between items-start '>
        <div className='flex items-center gap-4'>
            <Input type='text' className='w-[300px] focus-visible:ring-0' placeholder='Coupon Code'/>
                        <Button className=' py-4 px-12 bg-red-500 text-white'>Apply Coupon</Button>

        </div>
        <div className='border py-8 px-6 space-y-6 w-1/3  rounded-xl'>
            <h3 className='text-xl font-medium'>Cart Total</h3>
            <div className='flex justify-between items-center border-b pb-6'>
                <h6>Subtotal:</h6>
                <span>$1750</span>
            </div>
            <div className='flex justify-between items-center '>
                <h6>Shipping:</h6>
                <span>Free</span>
            </div>
            <div className='flex justify-between items-center border-t pt-6'>
                 <h6>Total:</h6>
                <span>$1750</span>
            </div>
            <div className='px-12'>

            <Button className='w-full py-4 px-12 bg-red-500 text-white'>Procees to Checkout</Button>
            </div>
        </div>
    </section>
  )
}

export default Checkout