import React from 'react'
import block1img from'../../../public/backgrounds/block1.png'
import { ArrowBigLeft, LucideArrowBigRight, MoveRight } from 'lucide-react'
import { Link } from 'react-router-dom'
const Block1Section = ({Products}) => {
     Products = Products.slice(5,13)
  return (
  <div className='text-gray-800 lg:h-70 bg-white shadow-lg mt-4 rounded  lg:flex w-full h-auto mb-3 '>
       
        <div className="relative md:w-[24%] border border-gray-200  border-r-0  flex justify-between ">
           <div className="lg:flex hidden">
            <img src={block1img} alt="" className='object-cover h-full w-full flex'/>
           <div className="absolute text-black top-1/7  translate-x-1/4 font-medium ">
           <p className='w-29'>Consumers and electronic gadgets</p>
           <button className='rounded bg-white px-2 mt-2 py-1 cursor-pointer hover:scale-90 hover:bg-blue-600 hover:text-white'>Source now</button>
           </div>
           </div>
           <div className='lg:hidden p-3 text-lg font-bold whitespace-nowrap'>Consumers and electronic gadgets</div>
        </div>

         <div className="lg:w-[76%]  lg:grid lg:grid-cols-4 flex  overflow-x-scroll  
    [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full
    [&::-webkit-scrollbar-thumb]:border [&::-webkit-scrollbar-thumb]:border-gray-100
    [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:lg:hidden">
{Products.map((prods,idx)=>{
    return(
        <Link key={idx} to={`/product/${prods.id}`} >
          
            <div className="cursor-pointer hover:scale-95 md:col-span-1 border border-gray-200/70 h-full flex  items-center justify-center gap-2 p-2 lg:flex-row flex-col lg:w-auto w-40">
                <div className="text-xl flex flex-col lg:order-1 order-2 font-medium lg:w-[60%]">
                    <h1 className='lg:text-left text-center md:text-md text-[1rem]'>{prods.name}</h1>
                    <div className="mt-1 text-gray-400 text-sm ">
                        <p className='lg:flex hidden'>From</p>
                        <span className='lg:hidden'>From</span><span> USD {prods.cost}</span>
                    </div>
                </div>
                <img src={prods.image} alt={prods.name} className='lg:h-17 lg:w-17 h-32 w-32 p-2 lg:mt-13  lg:order-2 order-1'  />               
            </div>

        </Link>
    )
})}
         </div>

         <div className="text-blue-500 text-lg font-medium lg:hidden flex p-3 items-center gap-2 ">
            <span>Source now </span><span><MoveRight/></span>
            
            </div>

    </div>
  
  
  )
}

export default Block1Section