import { Check } from 'lucide-react';
import React from 'react'
import { useParams } from 'react-router-dom';

const DescriptionSecion = ({Products}) => {
    const { id } = useParams();
   const product=Products.find((p)=>p.id === Number(id))
  return (
    <div className='hidden w-3/4 border border-gray-200 rounded  bg-white py-3 px-4 text-sm text-gray-600 lg:flex flex-col gap-4'>

        <ul className="flex gap-5 text-sm font-medium  border-b-2 border-gray-300">
            <li className=' text-blue-700  border-blue-700 border-b-2  pb-3 cursor-pointer'>Description</li>
            <li className=' text-gray-500 hover:text-blue-700  hover:border-blue-700 cursor-pointer hover:border-b-2  pb-3'>Reviews</li> 
            <li className=' text-gray-500 hover:text-blue-700  hover:border-blue-700 cursor-pointer hover:border-b-2  pb-3'>Shipping</li>       
            <li className=' text-gray-500 hover:text-blue-700  hover:border-blue-700 cursor-pointer hover:border-b-2  pb-3'>About sellers</li> 
        </ul>

        
        <p >{product.description}</p>
       
        <table className='w-2/3 border border-gray-300 rounded' >
            <tr className='border border-gray-300 '>
                <td className='p-2 bg-gray-300/50 col-span-1'>Model</td>
                <td className='p-2 col-span-2'>#29294</td>
            </tr>
            <tr className='border border-gray-300 '>
                <td className='p-2 bg-gray-300/50 col-span-1'>Style</td>
                <td className='p-2 col-span-2'>Classic style</td>
            </tr>
            <tr className='border border-gray-300 '>
                <td className='p-2 bg-gray-300/50 col-span-1'>Certificate</td>
                <td className='p-2 col-span-2'>IOS-4CTH-9</td>
            </tr>
            <tr className='border border-gray-300 '>
                <td className='p-2 bg-gray-300/50 col-span-1'>Size</td>
                <td className='p-2 col-span-2'>34mm x 21mm x 10mm</td>
            </tr>
            <tr className='border border-gray-300 '>
                <td className='p-2 bg-gray-300/50 col-span-1'>Memory</td>
                <td className='p-2 col-span-2'>256GB SSD/8GB RAM</td>
            </tr>
        </table>

        <div className="flex flex-col gap-1 ">
            <div className="flex gap-1 items-center">
                <Check size={15}/>
                <p>Some great featuren name here</p>
            </div>
            <div className="flex gap-1 items-center">
                <Check size={15}/>
                <p>Do give it a try</p>
            </div>
            <div className="flex gap-1 items-center">
                <Check size={15}/>
                <p>100 plus satisfied customers</p>
            </div>
            <div className="flex gap-1 items-center">
                <Check size={15}/>
                <p>1 year warrente</p>
            </div>
            
        
        </div>
    </div>
  )
}

export default DescriptionSecion