import React from 'react'
import { Link } from 'react-router-dom'

const SavedProducts = ({Products}) => {
  Products=Products.slice(3,10)
  return (
    <div className='md:mt-2 border-gray-300 md:border bg-white p-4 text-sm text-gray-600 overflow-x-scroll  [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full
    [&::-webkit-scrollbar-thumb]:border [&::-webkit-scrollbar-thumb]:border-gray-100
    [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:lg:hidden'>
        <b className='text-lg text-black'>Saved for later</b>
        <div className="flex items-center justify-between mt-2 w-full gap-2 ">
       {Products.map((prods,idx)=>{
        return(       
           <Link to={`/product/${prods.id}`} key={idx}>       
            <div className="cursor-pointer flex flex-col lg:w-1/6 w-30 hover:scale-95" >
                <div className="flex items-center justify-center h-30 w-30 border-gray-300 border rounded ">
                    <img src={prods.image} alt="" className='p-2 w-25 h-25' />
                </div>
               <p className='font-medium whitespace-nowrap'>{prods.name}</p>
               <p className='font-semibold text-black whitespace-nowrap'>{prods.cost}$ USD</p>
            </div>   
            </Link>  
        )
       })}
         </div>
    </div>
  )
}

export default SavedProducts