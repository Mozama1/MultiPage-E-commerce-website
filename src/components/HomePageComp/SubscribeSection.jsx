import React from 'react'

const SubscribeSection = () => {
  return (
    <div className="h-auto flex flex-col justify-center items-center text-black bg-gray-200 w-full">
            <h2 className='whitespace-nowrap font-semibold text-xl mx-auto py-3 '>Subscribe to our newsletter</h2>
            <p className='px-5'>Get daily news on upcoming offers from many suppliers all over the world</p>
            <div className="flex flex-row items-center justify-center py-3 gap-2 ">
                <input type="email" placeholder='Enter your email' className='placeholder:p-2 border outline-0 rounded-md py-2'/>
                <button className='bg-blue-600 p-2 rounded'>Subscribe</button>
            </div>
        </div>
  )
}

export default SubscribeSection