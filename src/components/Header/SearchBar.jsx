import React from 'react'
import {ChevronDown,Search} from 'lucide-react'
import CategoriesDropdown from './CategoriesDropdown'
const SearchBar = ({setcategories,categories,setIsLangOpen,setFlagsOpen,Products}) => {
  return (
    <div className="hidden md:flex flex-1 max-w-2xl mx-8 items-center bg-white text-black">
            <div className="relative w-full ">
              <input
                type="text"
                placeholder="Search"
                className="w-full focus:border-none focus:rounded-r-md border border-gray-700 rounded-l-md pl-4 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>

             <CategoriesDropdown setcategories={setcategories} categories={categories} setIsLangOpen={setIsLangOpen} setFlagsOpen={setFlagsOpen}/>
              <button className="absolute right-0 top-0 bottom-0 bg-blue-600 hover:bg-blue-700 px-4 rounded-r-md cursor-pointer">
                <Search size={18} />
              </button>
              
            </div>
          </div>

  )
}

export default SearchBar