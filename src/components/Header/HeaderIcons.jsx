import React from 'react'
import {MessageSquare, Package, ShoppingCart, User} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
const HeaderIcons = () => {
  const {cartCount} = useCart()

  return (
    <div className="flex items-center gap-4 sm:gap-6">
           
            <button className=" flex items-center gap-1 text-sm text-black hover:text-blue-500 hover:scale-90 cursor-pointer">
              <User size={18} /></button>

            <button className="hidden md:flex items-center gap-1 text-sm text-black hover:text-blue-500 hover:scale-90 cursor-pointer">
              <MessageSquare size={18} /></button>

            <button className="hidden md:flex items-center gap-1 text-sm text-black hover:text-blue-500 hover:scale-90 cursor-pointer">
              <Package size={18} /></button>

            <Link to='/cart'>
            <button className="flex items-center gap-1 text-sm hover:text-blue-600 relative">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] md:text-xs rounded-full md:px-1.5 md:py-0.5 min-w-[15px] text-center">
              {cartCount > 99 ? '99+' : cartCount}
            </span>
          )}
              {/* Optional badge */}
              {/* <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px]  rounded-full md:px-1  min-w-[15px] text-center">
                3
              </span> */}
            </button>
            </Link>
          </div>
  )
}

export default HeaderIcons