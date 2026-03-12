import { Heart, HeartIcon, Star, StarIcon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const ListView = ({filteredProducts}) => {
  return (
    <div className='flex flex-col justify-center gap-2 md:mt-2 w-full'>
      {filteredProducts.map((prods,idx)=>{
        return(
         <Link key={idx} to={`/product/${prods.id}`}>
           <div className="grid grid-cols-4 p-1  md:p-2 bg-white shadow-sm border-gray-200 shadow hover:cursor-pointer hover:scale-95 hover:shadow-lg">
            <div className="col-span-1 md:p-2  flex items-center justify-center"><img src={prods.image} alt={prods.name} className='md:h-25 md:w-25 p-2 md:p-0 h-19 w-19'/></div>
            <div className="col-span-3 flex flex-col md:p-2 ">
              <div className="flex justify-between">
                <p className='font-medium'>{prods.name}</p>
                <HeartIcon className=' md:border p-1 border-gray-200 text-blue-500 rounded hover:fill-red-500 hover:scale-120 hover:text-red-500' size={32}/>
              </div>
              <p className='font-bold -mt-2 md:text-md text-sm text-red-500 '>{prods.cost}$ USD</p>
          <div className="flex gap-3 items-center">
                <span className='flex items-center justify-center'>
                            <StarIcon size={10} fill="orange" color='orange' />
                            <StarIcon size={10} fill="orange" color='orange'/>                        
                            <StarIcon size={10} fill="orange" color='orange'/>
                            <StarIcon size={10} color='gray'/>
                            <StarIcon size={10} color='gray'/>
                            <span className='text-sm ml-2'>{prods.rating}</span>
                </span>
                <p className='text-gray-400 text-[12px] md:text-sm'>323 orders</p>
                <p className='text-green-600 font-medium text-[12px] md:text-md '>Free shipping</p>
          </div>
             
              <p className='lg:mt-2 text-[13px] hidden md:flex'>{prods.description.length > 100? `${prods.description.substring(0, 150)}...`: prods.description}</p>
              <p className='lg:mt-2 text-[13px] md:hidden'>{prods.description.length > 100? `${prods.description.substring(0, 50)}...`: prods.description}</p>
            </div>
          </div>
          
         </Link>
        )
      })}
    </div>
  )
}

export default ListView