import { Card } from '@/components/ui/card';
import React from 'react'
import { BsTelephone } from "react-icons/bs";
import { PiEnvelopeSimple } from "react-icons/pi";

const ContactToUs = () => {
    return (
        <Card className='space-y-8 py-10 px-9 border-none shadow-lg'>
            {/* phone */}
            <div className='space-y-6'>
                <div className='flex items-center gap-4'>
                    <div className='size-10 flex items-center justify-center rounded-full bg-secondary2 text-white'>
                        <BsTelephone size={20} />
                    </div>
                    <h3 className='font-medium'>Call To Us</h3>
                </div>
                <div className='space-y-4'>
                    <p>We are available 24/7, 7 days a week.</p>
                    <p>Phone: +8801611112222</p>
                </div>
            </div>
            <hr />
            {/* email */}
            <div className='space-y-6'>
                <div className='flex items-center gap-4'>
                    <div className='size-10 flex items-center justify-center rounded-full bg-secondary2 text-white'>
                        <PiEnvelopeSimple size={20} />
                    </div>
                    <h3 className='font-medium'>Write To US</h3>
                </div>
                <div className='space-y-4'>
                    <p>Fill out our form and we will contact you within 24 hours.</p>
                    <p>Emails: customer@exclusive.com</p>
                    <p>Emails: support@exclusive.com</p>
                </div>
            </div>
        </Card>
    )
}

export default ContactToUs