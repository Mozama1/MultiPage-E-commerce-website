import { EllipsisVertical, Heart, MessageSquareText, ShoppingBag, ShoppingCart } from 'lucide-react'
import React from 'react'
import CartProducts from '../components/CartPageComponents/CartProducts'
import PaymentSec from '../components/CartPageComponents/PaymentSec'
import SavedProducts from '../components/CartPageComponents/SavedProducts'
import YouMayLikeSection from '../components/ProductDetailsPageComp/YouMayLikeSection'
import Discount from '../components/ProductDetailsPageComp/Discount'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const CartPage = ({Products}) => {
    const { cartItems } = useCart();
    
  return (
    <div className=' bg-gray-200 text-black lg:pb-10 md:pb-5 pb-0'>
       
        <div className="flex justify-between py-3 px-6 items-center bg-white">
            <div className="md:flex gap-1 items-center hidden">
                <div className='p-2 text-sm bg-blue-400 rounded'>
                    <ShoppingBag color={'white'}/>
                </div>
                <p className='text-xl font-bold'>Brand</p>
            </div>
            <div className="hidden md:flex text-gray-400 items-center justify-center gap-2">
                <ShoppingBag  />
                <MessageSquareText />
                <Heart/>
                <ShoppingCart />
            </div>
            <Link to='/' className="flex md:hidden text-sm font-medium -ml-2 hover:text-blue-500 hover:scale-90 cursor-pointer">
            <div > 
                ← Shopping Cart
            </div>
            </Link>
        </div>

        <div className="flex flex-col lg:px-35 md:px-10 md:mt-5 ">         
             <div className="md:flex ">
                <CartProducts Products={cartItems}/>
               {cartItems.length >0 && <PaymentSec/>}
             </div>
             <SavedProducts  Products={Products}/>
             <Discount/>
             

        </div>
    </div>
  )
}

export default CartPage