import ProductCard from '@/app/components/ProductCard'
import React from 'react'

const RelatedItem = () => {
  return (
   <section className='space-y-10'>
        
     <div className='flex items-center gap-4'>
        <div className='bg-secondary2 w-5 h-10 rounded-md block'></div>
        <h2 className='text-secondary2 font-semibold'>Related Item</h2>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {Array.from({ length: 4 }).map((_, index) => (
          <ProductCard key={index} />
        ))}
        </div>
    </section>  )
}

export default RelatedItem