import React from 'react'
import Title from './Title'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import CategoryCard from './CategoryCard'

const Categories = () => {
  return (
    <section className='space-y-10'>
        <Title badge="Categories" title="Browse By Category" />

        <Carousel className="w-full "   opts={{
    align: "start",
    loop: true,
  }}
>
      <CarouselContent className="">
        {Array.from({ length: 8 }).map((_, index) => (
          <CarouselItem key={index} className=" md:basis-1/4 lg:basis-1/6">
            <CategoryCard />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
    <hr />
    </section>
  )
}

export default Categories