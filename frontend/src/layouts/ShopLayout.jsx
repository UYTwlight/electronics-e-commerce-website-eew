import React from 'react'
import { Outlet } from 'react-router-dom'
import ShoppingHeader from '@/components/shop/header.jsx'
import ShoppingFooter from '@/components/shop/footer.jsx'

const ShopLayout = () => {
  return (
    <div className='flex flex-col bg-white overflow-hidden'>
        <ShoppingHeader />
            <main className='flex flex-col w-full min-h-screen'>
                <Outlet />
            </main>
        <ShoppingFooter/>
    </div>
  )
}

export default ShopLayout;