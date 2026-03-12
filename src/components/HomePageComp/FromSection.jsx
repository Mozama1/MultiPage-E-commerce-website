import React from 'react'

const FromSection = () => {
  return (
    <div className="relative h-50 lg:h-100 w- bg-cover bg-center bg-no-  bg-[url('/backgrounds/form.png')]  before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-br before:to-green-400/50 before:from-blue-500/60 p-7">
        <div className="absolute  md:w-1/3 w-1/2">
            <p className=' text-white font-semibold text-xl lg:text-3xl mb-3'>An easy way to send requests to all suppliers</p>
        <p  className='hidden lg:block'>Do try us to get amazing discounts and special offers</p>
        <button className='bg-blue-600 text-white md:text-md text-sm rounded font-medium p-2 flex items-center lg:hidden'>Send inquiery</button>       
        </div>
 
 {/* form */}

 <div className="absolute lg:flex shadow-md left-190 w-90 h-84 bg-white rounded flex-col p-5  text-black gap-5 hidden ">
    <h1 className='font-medium text-xl '>Send quote to suppliers</h1>
    <form action="" className=' flex flex-col gap-5'>
         <input type="text" placeholder='Type more details'  className='placeholder:text-gray-700 placeholder:text-md  p-2 border border-gray-200/90 rounded-lg'/>
         <textarea type="text" placeholder='What item do you need?'  className='placeholder:text-gray-400 font-medium placeholder:text-md  p-2 border border-gray-200/90 rounded-lg'/>
         <div className="flex w-full gap-3">
            <input type="text" placeholder='Quantity' className='placeholder:text-gray-400 font-medium placeholder:text-md  p-2 border border-gray-200/90 rounded-lg w-1/2'/>
            <select name="" id="" className='placeholder:text-gray-400 font-medium placeholder:text-md  p-2 border border-gray-200/90 rounded-lg w-1/2'>
                <option value="Pcs">Pcs</option>
                <option value="Pcs">full set</option>
                <option value="Pcs">different</option>
            </select>
           
         </div>
          <button type='Submit' className='bg-blue-600 text-white px-3 py-1 rounded hover:scale-95 w-40 font-medium'>Send inquiery</button>
    </form>
 </div>

       </div>
  )
}

export default FromSection