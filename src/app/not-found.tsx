import { Button } from '@/components/ui/button'
import React from 'react'
import BreadCrumb from './about/components/BreadCrumb'

const NotFound = () => {
  return (
    <main className='py-20 space-y-20'>
      <BreadCrumb title="Not Found" link="/not-found" />
      <div className='text-center'>
        <h1 className='text-8xl font-medium mb-10'>404 Not Found</h1>
        <p className='mb-20'>Your visited page not found. You may go home page.</p>
        <Button className='bg-secondary2 text-white'>Back to home page</Button>
      </div>
        
    </main>
  )
}

export default NotFound