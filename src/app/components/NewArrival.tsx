import React from 'react'
import Title from './Title'
import Image from 'next/image'
import ps5 from '../../../public/images/ps5-playstation.png'
import hat from '../../../public/images/womanwithhat.png'
import speakers from '../../../public/images/speakers.png'
import perfume from '../../../public/images/perfume.png'
import FeatureText from './FeatureText'


const NewArrival = () => {
    return (
        <section className='space-y-10'>
            <Title badge={"Featured"} title={"New Arrival"} />
            <div className='grid grid-cols-12 gap-8'>
                <div className='relative bg-black text-white col-span-6 pt-22 px-7 rounded-sm'>
                    <Image src={ps5} alt='ps-5' />
                    <FeatureText title={"PlayStation 5"} decs={"Black and White version of the PS5 coming out an sale"} />
                </div>
                <div className='col-span-6 flex flex-col gap-8'>
                    <div className='relative bg-black text-white    rounded-sm flex justify-end'>
                        <Image src={hat} alt='ps-5' />
                        <FeatureText title={"Women’s Collections"} decs={"Featured woman collections that give you another vibe."} />
                    </div>         
                           <div className='grid grid-cols-6 gap-8'>
                        <div className='relative bg-black text-white  p-8 rounded-sm col-span-3'>
                            <Image src={speakers} alt='ps-5' />
                            <FeatureText title={"Speakers"} decs={"Amazon wireless speakers"} />
                        </div>
                        <div className='relative bg-black text-white  p-8 rounded-sm col-span-3'>
                            <Image src={perfume} alt='ps-5' />
                            <FeatureText title={"Perfume"} decs={"GUCCI INTENSE OUD EDP"} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default NewArrival