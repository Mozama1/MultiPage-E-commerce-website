import { HeartIcon, StarIcon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const GridView = ({filteredProducts}) => {
  return (
     <div className='grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 items-center justify-center w-full  mt-2 md:gap-4 gap-2 '>
      {filteredProducts.map((prods,idx)=>{
        return(
         <Link key={idx} to={`/product/${prods.id}`}>
           <div className="col-span-1 flex flex-col  justify-center p-1 md:p-3 bg-white shadow-md border-gray-200 h-full hover:cursor-pointer hover:scale-95 hover:shadow-lg">
            <div className=" p-1 flex items-center justify-center border-b border-gray-200"><img src={prods.image} alt={prods.name} className='md:h-35 md:w-35 md:p-2 p-1 h-25 w-25'/></div>          
              <div className="flex justify-between items-center mt-2 px-1">
                {/* <p className='font-medium'>{prods.caption}</p> */}
                <div>
                   <p className='font-bold md:text-md md:text-sm text-[12px]'>{prods.cost}$ USD</p>
                  <span className='flex items-center '>
                            <StarIcon size={10} fill="orange" color='orange' />
                            <StarIcon size={10} fill="orange" color='orange'/>                        
                            <StarIcon size={10} fill="orange" color='orange'/>
                            <StarIcon size={10} color='gray'/>
                            <StarIcon size={10} color='gray'/>
                </span>
                </div>
                <HeartIcon className=' border p-1 border-gray-200 text-blue-500 rounded hover:fill-red-500 hover:scale-120 hover:text-red-500' size={26}/>
              </div>
              <p className='font-medium md:text-sm text-gray-500 px-1 text-[12px]'>{prods.name}</p>
             
              <p className='text-[13px] hidden md:flex px-1'>{prods.description.length > 100? `${prods.description.substring(0, 50)}...`: prods.description}</p>
              {/* for mobile */}
              <p className='text-[11px] px-1 md:hidden' >{prods.caption}</p>
            </div>
          
          
         </Link>
        )
      })}
    </div>
  )
}

export default GridView