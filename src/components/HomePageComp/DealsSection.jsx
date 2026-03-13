import React from 'react'
import { Link } from 'react-router-dom'

const DealsSection = ({Products}) => {
    Products = Products.slice(0,5)
  return (
    <div className='text-gray-800 h-70 bg-white shadow-lg mt-4 rounded  md:flex  h-auto md:w-full   '>
        <div className="md:w-[24%] border border-gray-200/70 p-3 lg:p-6 border-r-0 md:block flex justify-between ">
           <div>
             <h1 className='lg:text-xl text-md font-bold text-gray-600'>Deals and Offers</h1>
            <h3 className='font-semibold text-gray-400 text-sm md:text-md '>Hygine equipments</h3>
           </div>
            <div className="flex gap-2 text-sm md:mt-5 flex-wrap">
                <div className="bg-gray-600/80 text-white rounded flex items-center justify-center flex-col leading-4 px-2 py-1 ">
                    <p className='font-bold'>04</p>
                    <p>Days</p>
                </div>
                 <div className="bg-gray-600/80 text-white rounded flex items-center justify-center flex-col leading-4 px-2 py-1 ">
                    <p className='font-bold'>13</p>
                    <p>Hour</p>
                </div>
                <div className="bg-gray-600/80 text-white rounded flex items-center justify-center flex-col leading-4 px-2 py-1 ">
                    <p className='font-bold'>34</p>
                    <p>Min</p>
                </div>
                <div className="bg-gray-600/80 text-white rounded hidden md:flex items-center justify-center flex-col leading-4 px-2 py-1 ">
                    <p className='font-bold'>21</p>
                    <p>Sec</p>
                </div>
            </div>
        </div>
         <div className="md:w-[76%]  md:grid md:grid-cols-5 flex  overflow-x-scroll  
    [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full
    [&::-webkit-scrollbar-thumb]:border [&::-webkit-scrollbar-thumb]:border-gray-100
    [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:md:hidden">
{Products.map((prods,idx)=>{

    
    return(
        <Link key={idx} to={`/product/${prods.id}`}>        
            <div className="cursor-pointer hover:scale-95 w-[180px]  md:w-auto md:col-span-1  border border-gray-200/70 h-full flex flex-col items-center justify-center gap-1 p-2 ">
                <img src={prods.image} alt={prods.name} className='md:h-40 md:w-40 h-32 w-32 p-2' />
                <h2 className='text-gray-800 md:text-lg font-stretch-75%'>{prods.name}</h2>
                <div className="bg-red-200 text-red-500 flex items-center justify-center px-3 rounded-full font-semibold text-[0.7rem] md:text-md ">-{prods.off}%</div>
            </div>       
        </Link>
    )
})}
         </div>

    </div>
    
  )
}

export default DealsSection