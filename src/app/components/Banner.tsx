import Image from 'next/image'
import React from 'react'
import Jbl from '../../../public/images/JBL_BOOMBOX.png'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
const Banner = () => {
    return (
        <section className=' flex items-center bg-black p-10'>
            <div className='p-16 text-white space-y-16'>
                <div className='flex items-center gap-6'>
                    <span className='text-third font-semibold'>Categories</span>
                </div>
                <h1 className='text-5xl font-semibold'>
                    Enhance Your                     <br />
                    Music Experience                </h1>
                <Link href={'/'}>
                    <Button className='bg-third text-white'>
                        Shop Now
                    </Button>
                </Link>
            </div>
            <div className='flex-1'>
                <Image src={Jbl} alt='hero' width={'600'} height={'420'} />
            </div>
        </section>)
}

export default Banner