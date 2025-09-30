import React from 'react'

const FeatureText = ({title,decs}) => {
  return (
    <div className='space-y-4 absolute left-6 bottom-6'>
        <h3 className='text-2xl font-semibold '>{title}</h3>
        <p className='w-[255px]'>
            {decs}
        </p>
        <button className='underline'>
            Shop Now
        </button>
    </div>
  )
}

export default FeatureText