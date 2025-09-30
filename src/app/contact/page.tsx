import React from 'react'
import ContactToUs from './components/ContactToUs'
import SendMessageBox from './components/SendMessageBox'
import BreadCrumb from '../about/components/BreadCrumb'

const ContactPage = () => {
  return (
    <main className='flex flex-col py-10 gap-40'>
                <BreadCrumb title='Contact' link='/contact' />

        <section className='flex justify-between'>
            <ContactToUs/>
            <SendMessageBox/>
        </section>
    </main>
  )
}

export default ContactPage