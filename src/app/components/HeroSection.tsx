"use client";
import { ArrowRight, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { ElementType } from 'react'
import apple from '../../../public/images/apple.png';
import hero from '../../../public/images/hero.png';
import Autoplay from "embla-carousel-autoplay"


import {
  Carousel,
  CarouselContent,
  CarouselItem
} from "@/components/ui/carousel"
const HeroSection = () => {
    const Lists : { id: number; title: string; link: string, icon?: ElementType}[] = [
        { id: 1, title: 'Woman’s Fashion', link: '/woman’s-fashion', icon: ChevronRight },
        { id: 2, title: 'Men’s Fashion', link: '/men’s-fashion', icon: ChevronRight },
        { id: 3, title: 'Electronics', link: '/electronics' },
        { id: 4, title: 'Home & Lifestyle', link: '/home&lifestyle' },
        { id: 5, title: 'Medicine', link: '/medicine' },
        { id: 6, title: 'Sports & Outdoors', link: '/sports&outdoors' },
        { id: 7, title: 'Baby’s & Toys', link: '/baby’s&toys' },
        { id: 8, title: 'Groceries & Pets', link: '/groceries&pets' },
        { id: 9, title: 'Health & Beauty', link: '/health&beauty'}
    ]
  return (
    <section className='flex '>
        <aside className='w-1/4  p-10 pb-0 pl-0 border-r border-gray-400'>
            <ul className='flex flex-col justify-between h-full'>
            {Lists.map((list) => (
                <li key={list.id} className='flex items-center gap-2'>
                <Link href={list.link} className='link flex-grow'>{list.title}</Link>
                {list.icon && <list.icon className="inline-block ml-2 h-4 w-4" />}
            </li>
            ))}
            
        </ul>
        </aside>
        <div className='w-3/4 p-10'>
        
        <Carousel       plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
>
  <CarouselContent>
    <CarouselItem>
        <div className=' flex items-center bg-black'>
            <div className='p-16 text-white space-y-16'>
                <div className='flex items-center gap-6'>
                    <Image src={apple} alt={'logo'} width={'40'} height={'49'} />
                    <span>iPhone 14 Series</span>
                </div>
                <h1 className='text-5xl font-semibold'>
                    Up to 10%
                    <br />
                    off Voucher
                </h1>
                <Link href={'/'}>
            <span className='underline'>
                Shop Now
            </span>
            <ArrowRight className='inline-block ml-2 h-4 w-4' />
                </Link>
            </div>
            <div className='flex-1'>
                <Image src={hero} alt='hero' width={'496'} height={'352'}/>
            </div>
        </div>
    </CarouselItem>
    <CarouselItem>
        <div className=' flex items-center bg-black'>
            <div className='p-16 text-white space-y-16'>
                <div className='flex items-center gap-6'>
                    <Image src={apple} alt={'logo'} width={'40'} height={'49'} />
                    <span>iPhone 14 Series</span>
                </div>
                <h1 className='text-5xl font-semibold'>
                    Up to 10%
                    <br />
                    off Voucher
                </h1>
                <Link href={'/'}>
            <span className='underline'>
                Shop Now
            </span>
            <ArrowRight className='inline-block ml-2 h-4 w-4' />
                </Link>
            </div>
            <div className='flex-1'>
                <Image src={hero} alt='hero' width={'496'} height={'352'}/>
            </div>
        </div>
    </CarouselItem><CarouselItem>
        <div className=' flex items-center bg-black'>
            <div className='p-16 text-white space-y-16'>
                <div className='flex items-center gap-6'>
                    <Image src={apple} alt={'logo'} width={'40'} height={'49'} />
                    <span>iPhone 14 Series</span>
                </div>
                <h1 className='text-5xl font-semibold'>
                    Up to 10%
                    <br />
                    off Voucher
                </h1>
                <Link href={'/'}>
            <span className='underline'>
                Shop Now
            </span>
            <ArrowRight className='inline-block ml-2 h-4 w-4' />
                </Link>
            </div>
            <div className='flex-1'>
                <Image src={hero} alt='hero' width={'496'} height={'352'}/>
            </div>
        </div>
    </CarouselItem>
  </CarouselContent>

</Carousel>
        </div>
    </section>
  )
}

export default HeroSection