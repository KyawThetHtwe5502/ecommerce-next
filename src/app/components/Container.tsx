import React from 'react'

type Props = {

    children: React.ReactNode
}
const Container = ({children}: Props) => {
  return (
    <div className='flex flex-col py-10 gap-40'>{children}</div>
  )
}

export default Container