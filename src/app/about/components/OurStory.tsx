import Image from 'next/image'
import React from 'react'
import portrait from '../../../../public/images/portrait.png'
const OurStory = () => {
  return (
    <section className='grid grid-cols-12 items-center gap-10'>
        <div className='space-y-10 col-span-6'>
            <h1 className='text-5xl font-semibold'>Our Story</h1>
            <div className='space-y-6'>
            <p>Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region. </p>
            <p>Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.</p>
            </div>
        </div>
            <Image src={portrait} alt="Our Story" className='col-span-6 rounded'  />
    </section>
  )
}

export default OurStory