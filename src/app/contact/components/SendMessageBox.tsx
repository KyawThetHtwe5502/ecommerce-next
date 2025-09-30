import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import React from 'react'

const SendMessageBox = () => {
  return (
    <Card  className='space-y-8 py-10 px-9 border-none shadow-lg'>
        <form className='space-y-8'>
            <div className='flex items-center gap-4'>
                <Input type='text' placeholder='Your Name *' className='bg-secondary border-none w-full'/>
                <Input type='email' placeholder='Your Email *' className='bg-secondary border-none w-full'/>
                <Input type='number' placeholder='Your Phone *' className='bg-secondary border-none w-full'/>
            </div>
            <Textarea placeholder='Your Massage' className='bg-secondary border-none w-full h-[207px]' />
            <div className='flex justify-end'>
        <Button className='bg-secondary2 text-white'>Send Massage</Button>
        </div>
        </form>
        

    </Card>
  )
}

export default SendMessageBox