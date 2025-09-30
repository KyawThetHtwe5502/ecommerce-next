import { Card } from '@/components/ui/card'
import { Smartphone } from 'lucide-react'
import React from 'react'

const CategoryCard = () => {
  return (
    <Card className='hover:bg-[#DB4444] hover:text-white duration-200 transition-colors flex justify-center items-center'>
        <Smartphone className='h-14 w-14 '/>
        <span>Phones</span>
    </Card>
  )
}

export default CategoryCard