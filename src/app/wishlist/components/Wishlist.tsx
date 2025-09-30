import { Button } from '@/components/ui/button'
import React from 'react'

const Wishlist = () => {
  return (
    <section>
        <div className='flex items-center justify-between'>
            <h1>Wishlist (4)</h1>
            <Button variant={"outline"}>
                Remove All
            </Button>
        </div>
    </section>
  )
}

export default Wishlist