import { ChevronDown } from 'lucide-react';
import React, { useState } from 'react'
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
const categoriess = ['Tech','Cloth','Interior','Games','Electronics', 'Beauty' , 'Food'];

const CategoriesDropdown = ({setcategories,categories,setIsLangOpen,setFlagsOpen}) => {
  const [categoryType,setcategoryType]= useState('All Categories')
//   useEffect(() => {
//   setcategoryType('All Categories');
// }, [location.pathname]);
  return (
    <div>
         <button onClick={()=>{setcategories(!categories);setIsLangOpen(false); setFlagsOpen(false)}} className=' absolute right-12 h-full px-2 text-black  flex items-center top-0 gap-2 '>
                <span className='hover:text-gray-500'>{categoryType}</span>
                
                <span ><ChevronDown size={16}/></span>
               {categories && (
                 <div className=" w-33 shadow-md mt-2 rounded  absolute top-10 right-1 h-auto text-black bg-white z-1">
                  
                   {categoriess.map((cates,idx)=>{
                    return(
                      <Link to={`/category/${cates.toLowerCase()}`} key={idx}>
                        <p className=" w-full py-1 hover:bg-gray-300" onClick={() => {setcategories(false);setcategoryType(cates)}} >{cates}</p>
                      </Link>
                       
                    )
                   })}
                    
                </div>
               )}
              </button>
    </div>
  )
}

export default CategoriesDropdown