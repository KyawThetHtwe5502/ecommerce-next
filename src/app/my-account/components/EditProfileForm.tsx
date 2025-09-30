import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import React from 'react'

const EditProfileForm = () => {
    return (
        <section className='rounded shadow-lg py-10 px-20 '>
            <form className='space-y-5'>
                <h3 className='text-xl  font-medium text-secondary2'>Edit Your Profile</h3>
                {/* name */}
                <div className='flex items-center justify-between w-full gap-14'>
                    <div className='w-full flex flex-col gap-2'>
                        <label htmlFor="first-name">First Name</label>
                        <Input type='text' id='first-name' placeholder='Md' className='w-full bg-secondary border-none ' />
                    </div>
                    <div className='w-full flex flex-col gap-2'>
                        <label htmlFor="last-name">Last Name</label>
                        <Input type='text' id='last-name' placeholder='Rimel' className='w-full bg-secondary border-none ' />
                    </div>
                </div>
                {/* email & address */}
                <div className='flex items-center gap-14 w-full'>
                    <div className='w-full flex flex-col gap-2'>
                        <label htmlFor="email">Email</label>
                        <Input type='email' id='email' placeholder='rimel1111@gmail.com' className='w-full bg-secondary border-none ' />
                    </div>
                    <div className='w-full flex flex-col gap-2'>
                        <label htmlFor="address">Address</label>
                        <Input type='text' id='address' placeholder='Kingston, 5236, United State' className='w-full bg-secondary border-none ' />
                    </div>
                </div>
                {/* password changes */}
                <div className='w-full flex flex-col gap-2'>
                    <label>Password Changes</label>
                    <div className='space-y-4'>
                    <Input type='password' placeholder='Current Password'  className='w-full bg-secondary border-none ' />
                    <Input type='password' placeholder='New Password'  className='w-full bg-secondary border-none ' />
                    <Input type='password' placeholder='Confirm New Password'  className='w-full bg-secondary border-none ' />
                    </div>
                </div>
                <div className='flex items-center justify-end gap-8'>
                    <button type='reset' >Cancel</button>
                    <Button type='submit' className='bg-secondary2 text-white'>Save Changes</Button>
                </div>
            </form>
        </section>
    )
}

export default EditProfileForm