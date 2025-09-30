import Image from 'next/image'
import React from 'react'
import Tom from '../../../../public/images/Tom.png';
import emma from '../../../../public/images/emma.png';
import will from '../../../../public/images/will.png';
import { FiTwitter } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { RiLinkedinLine } from "react-icons/ri";

const Members = () => {
  return (
    <section className='flex justify-between items-center gap-8'>
      {/* Tom  */}
      <div>
        <div className='bg-secondary pb-0 pt-10 px-16 rounded'>
          <Image src={Tom} alt='tom' height={391} />
        </div>
        <div className='space-y-4 mt-8'>
          <h2 className='text-3xl font-medium'>Tom Cruise</h2>
          <p>Founder & CEO</p>
          <div className='flex items-center gap-4'>
            <a href="#" >
              <FiTwitter className='inline-block size-4' />
            </a>
            <a href="#" >
              <FaInstagram className='inline-block size-4' />
            </a>
            <a href="#" >
              <RiLinkedinLine className='inline-block size-4' />
              </a>      
              
            </div>
            </div>
      </div>
      <div>
        <div className='bg-secondary pb-0 pt-10 px-16 rounded'>
          <Image src={emma} alt='emma' height={391} />
        </div>
        <div className='space-y-4 mt-8'>
          <h2 className='text-3xl font-medium'>Emma Watson</h2>
          <p>Managing Director</p>
          <div className='flex items-center gap-4'>
            <a href="#" >
              <FiTwitter className='inline-block size-4' />
            </a>
            <a href="#" >
              <FaInstagram className='inline-block size-4' />
            </a>
            <a href="#" >
              <RiLinkedinLine className='inline-block size-4' />
              </a>      
              
            </div>
            </div>
      </div>
      <div>
        <div className='bg-secondary pb-0 pt-10 px-16 rounded'>
          <Image src={will} alt='will' height={391} />
        </div>
        <div className='space-y-4 mt-8'>
          <h2 className='text-3xl font-medium'>Will Smith</h2>
          <p>Product Designer</p>
          <div className='flex items-center gap-4'>
            <a href="#" >
              <FiTwitter className='inline-block size-4' />
            </a>
            <a href="#" >
              <FaInstagram className='inline-block size-4' />
            </a>
            <a href="#" >
              <RiLinkedinLine className='inline-block size-4' />
              </a>      
              
            </div>
            </div>
      </div>
    </section>
  )
}

export default Members