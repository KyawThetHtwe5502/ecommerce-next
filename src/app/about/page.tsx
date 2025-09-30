import React from 'react'
import BreadCrumb from './components/BreadCrumb'
import OurStory from './components/OurStory'
import Rate from './components/Rate'
import Members from './components/Members'
import OurServices from '../components/OurServices'

const About = () => {
  return (
    <main className='flex flex-col gap-40 py-10'>
        <BreadCrumb title='About' link="/about" />
        <OurStory/>
        <Rate/>
        <Members/>
        <OurServices/>
    </main>
  )
}

export default About