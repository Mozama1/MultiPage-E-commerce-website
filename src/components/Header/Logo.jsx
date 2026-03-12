import { Menu, ShoppingCart } from 'lucide-react'
import React from 'react'

const Logo = ({setIsMobileMenuOpen,isMobileMenuOpen}) => {
  return (
    <div className='flex items-center'>
        <button
              className="md:hidden mr-3 text-black hover:text-blue-600 hover:scale-95 hover:cursor-pointer focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu">
                <Menu size={24} />
            </button>
            <div className="flex items-center gap-2 font-bold text-xl">
              <div className="bg-blue-600 p-1.5 rounded ">
                <ShoppingCart size={20} className="text-white" />
              </div>
              <span className='md:hidden block  lg:block'>Brand</span>
              {/* <span className='hidden'>Brand</span> */}
            </div>
    </div>
  )
}

export default Logo