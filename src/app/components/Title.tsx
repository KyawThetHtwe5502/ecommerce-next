import React from 'react'

const Title = ({badge,title}) => {
  return (
    <div className='space-y-10'>
         {/* today's discount product section */}
        <div className='flex items-center gap-4'>
        <div className='bg-secondary2 w-5 h-10 rounded-md block'></div>
        <h2 className='text-secondary2 font-semibold'>{badge}</h2>
        </div>


        {/* flash sale time */}
        <div>
            <h2 className='text-4xl font-semibold'>{title}</h2>

        </div>
    </div>
  )
}

export default Title