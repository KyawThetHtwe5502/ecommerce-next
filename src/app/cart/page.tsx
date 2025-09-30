import React from 'react'
import BreadCrumb from '../about/components/BreadCrumb'
import CartTable from './components/CartTable'
import Checkout from './components/Checkout'

const CartPage = () => {
    return (
        <main className='flex flex-col py-10 gap-40'>
            <BreadCrumb title='Cart' link='/cart' />
            <CartTable />
            <Checkout />
        </main>
    )
}

export default CartPage