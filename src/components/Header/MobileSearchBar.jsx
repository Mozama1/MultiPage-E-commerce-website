import { Search } from 'lucide-react'
import React from 'react'

const MobileSearchBar = () => {
  return (
    <div>
        <div className=" h-12 md:hidden px-4 md:px-9  mx-auto  flex items-center bg-white text-black sm:-mt-2 -mt-3 gap-2">
            <Search size={18} className='flex items-center justify-center cursor-pointer'/> 
                
             <input type="text" placeholder='input ur wish' className='w-full flex-1  border border-gray-700 rounded px-4 py-1 sm:py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 outline-none focus:border-none'/>
           
      </div>
    </div>
  )
}

export default MobileSearchBar