import { Input } from '@/components/ui/input'
import {  Heart, Search } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const NavBar = () => {
  return (
    <nav className=' border-b'>
    <div className='container mx-auto pb-4 pt-5 flex items-center justify-between p-4 '>

      <h1 className="text-xl font-bold">Exclusive</h1>
      <ul className='flex items-center gap-12'>
            <li>
                <Link href="/">Home</Link>
            </li>
            <li>
                <Link href="/contact">Contact</Link>
            </li>
            <li>
                <Link href="/about">About</Link>
            </li>
            <li>
                <Link href="/sign-up">Sign Up</Link>
            </li>
      </ul>
      <div className='flex items-center justify-between'>
        <div className='relative flex items-center'>
        <Input className='bg-secondary focus-visible:ring-0 ring-0 border-none outline-0'/>
        <Search className='absolute right-2 top-2 h-4 w-4 text-gray-500' />
      </div>
      <Heart className='ml-4 h-6 w-6 text-gray-500' />
      </div>
      
    </div>
    </nav>
  )
}

export default NavBar