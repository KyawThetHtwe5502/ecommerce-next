import { Input } from '@/components/ui/input'
import { SendHorizonal } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import React from 'react'
import playStore from '../../public/images/google-play.png';
import appStore from '../../public/images/download-appstore.png';
import Image from 'next/image';
import { RiFacebookLine } from "react-icons/ri";
import { FiTwitter } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { RiLinkedinLine } from "react-icons/ri";

const Footer = () => {
    return (
        <section className='bg-black'>
            <div className='container mx-auto flex items-start gap-20 py-20 text-white'>
                {/* Exclusive  */}
                <div>
                    <h3 className='text-2xl font-bold mb-6'>Exclusive</h3>
                    <p className='text-xl font-medium mb-6'>Subscribe</p>
                    <span>Get 10% off your first order</span>
                    <div className='relative flex items-center mt-4'>
                        <Input className='bg-black text-white focus-visible:ring-0 ring-0 rounded border-white outline-0 px-3 py-4' placeholder='Enter your email' />
                        <SendHorizonal className='absolute right-2 top-1 size-6 text-white' />
                    </div>
                </div>
                {/* Support */}
                <div className='space-y-6'>
                    <h3 className='text-2xl font-bold'>Support</h3>
                    <ul className='space-y-4'>
                        <li className='w-[175px]'>111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.</li>
                        <li>exclusive@gmail.com</li>
                        <li>+88015-88888-9999</li>
                    </ul>
                </div>
                {/* Account */}
                <div className='space-y-6'>
                    <h3 className='text-2xl font-bold'>Account</h3>
                    <ul className='space-y-4'>
                        <li>My Account</li>
                        <li>Login / Register</li>
                        <li>Cart</li>
                        <li>Wishlist</li>
                        <li>Shop</li>
                    </ul>
                </div>
                {/* Quick Link */}
                <div className='space-y-6'>
                    <h3 className='text-2xl font-bold'>Quick Link</h3>
                    <ul className='space-y-4'>
                        <li>Privacy Policy</li>
                        <li>Terms Of Use</li>
                        <li>FAQ</li>
                        <li>Contact</li>
                    </ul>
                </div>
                {/* Download App */}
                <div className='space-y-6'>
                    <h3 className='text-2xl font-bold'>Download App</h3>
                    <p>Save $3 with App New User Only</p>

                    <div className='flex items-center gap-4 '>
                        <div className='bg-white border border-gray-300  p-1 '>
                            <QRCodeSVG value="https://example.com" size={80} />

                        </div>
                        <div className='space-y-4'>
                            <Image src={playStore} alt='play-store' width={104} height={30} />
                            <Image src={appStore} alt='play-store' width={104} height={30} />
                        </div>
                    </div>
                    <div className='space-x-6'>
                        <a href="#" className='text-white text-sm size-6'>
                            <RiFacebookLine className='inline-block size-6' />
                        </a><a href="#" className='text-white text-sm size-6'>
                            <FiTwitter className='inline-block size-6' />
                        </a><a href="#" className='text-white text-sm size-6'>
                            <FaInstagram className='inline-block size-6' />
                        </a><a href="#" className='text-white text-sm size-6'>
                            <RiLinkedinLine className='inline-block size-6' />
                        </a>
                    </div>
                </div>
            </div>
            <div className='py-4 border-t border-gray-500 text-gray-500 flex items-center justify-center gap-1.5'>
                <span className='text-xl'>&copy;</span>
                <span>Copyright Rimel 2022. All right reserved</span>
            </div>
        </section>
    )
}

export default Footer