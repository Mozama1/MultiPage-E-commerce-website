import React from 'react'
import { Link } from 'react-router-dom'

const RecommendSection = ({Products}) => {
  Products = Products.slice(21,31)
  return (
   <div className=" bg-white px-2 ">
    <p className='text-black md:text-2xl text-lg font-bold mt-3 md:ml-0 ml-2! '>Recommended Items</p>
     <div className='w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 md:gap-x-10 gap-x-2  mx-auto py-10 gap-y-5 text-black font-sans px-2 md:px-0'>

        {Products.map((product,idx)=>{
            return(
                    <Link key={idx} to={`/product/${product.id}`}>
                   <div className='cursor-pointer hover:scale-95 flex flex-col h-64 border border-gray-200 items-center  justify-center md:px-3 px-2 shadow-gray-200 shadow'>
                    <div className="md:h-40 md:w-40 h-35 w-35 px-3 pb-33 ">
                     <img src={product.image} alt={product.cost} className='object-cover'/>
                      </div>                    
                     <h3 className='self-start font-semibold md:text-md text-sm '>{product.cost} USD</h3>
                     <p className=' self-start text-gray-500 md:font-semibold leading-5 text-sm md:text-md'>{product.caption}</p>                   
                     </div>
                  
                    </Link>             
            )
        })}
    </div>
   </div>
  )
}

export default RecommendSection