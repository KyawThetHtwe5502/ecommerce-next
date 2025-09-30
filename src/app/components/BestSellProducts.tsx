import React from 'react'
import Title from './Title'
import ProductCard from './ProductCard'
import { Button } from '@/components/ui/button'

const BestSellProducts = () => {
  return (
    <section className='space-y-10'>
        <div className='flex justify-between items-end'>
        <Title badge={"This Month"} title={"Best Selling Products"} />
        <Button className='bg-secondary2 text-white font-medium'>View all</Button>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {Array.from({ length: 4 }).map((_, index) => (
          <ProductCard key={index} />
        ))}
        </div>
    </section>
  )
}

export default BestSellProducts