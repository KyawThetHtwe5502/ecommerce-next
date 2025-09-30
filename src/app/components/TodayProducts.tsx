import Image from 'next/image'
import React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import ProductCard from './ProductCard'
import { Button } from '@/components/ui/button'
import Title from './Title'

const TodayProducts = () => {
  return (
    <section className='space-y-10'>

        {/* today's discount product section */}
        <Title badge="Today’s" title="Flash Sale" />
        
        <Carousel className="w-full "   opts={{
    align: "start",
    loop: true,
  }}
>
      <CarouselContent className="">
        {Array.from({ length: 4 }).map((_, index) => (
          <CarouselItem key={index} className=" md:basis-1/2 lg:basis-1/4">
            <ProductCard/>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
    
        <div className='flex justify-center items-center mt-10'>
            <Button className='bg-secondary2 font-medium text-white px-12 py-4'>View All Products</Button>
        </div>
        <hr />
    </section>
  )
}

export default TodayProducts