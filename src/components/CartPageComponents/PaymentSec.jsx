import React from 'react'

const PaymentSec = () => {
  return (
    <div className='flex md:hidden xl:flex flex-col  xl:px-2 text-gray-500 text-sm space-y-3 -mt-2 xl:mt-0'>

<div className="xl:flex  justify-center flex-col gap-2 p-2 border-gray-200 border bg-white rounded hidden">
            <p className=''>Have a cupon?</p>
            <div className="border flex">
                <label htmlFor="" className='flex rounded h-7'>
                    <input type="text" placeholder='Add cupon' className='p-2 placeholder:text-sm text-sm' />
                    <p className='text-white bg-blue-600  hover:bg-green-500 p-2 text-sm flex items-center justify-center'>Apply</p>
                    </label>
            </div>
</div>
<div className=" p-2 border-gray-200 xl:border bg-white rounded">
        <div className="flex justify-between pt-3 ">
            <p>Subtotal</p>
            <p>234$</p>
        </div>
        <div className="flex justify-between  ">
            <p>Discount</p>
            <p className='text-red-500'>-126$</p>
        </div>
         <div className="flex justify-between pb-3">
            <p>Discount</p>
            <p className='text-green-500'>+36$</p>
        </div>
        <hr  />
        <div className="flex justify-between pt-3 font-bold text-black text-md">
            <p>Total Amount</p>
            <p className=''>+836$ USD</p>
        </div>
        <button className='mt-3 font-medium flex justify-center text-md bg-green-500 text-shadow-white hover:cursor-pointer hover:scale-90 transition-all duration-300 hover:bg-white hover:border-green-500 border  hover:text-green-500 py-2 w-full rounded-md text-white'>Checkout
        </button>
</div>
  
    </div>
  )
}

export default PaymentSec