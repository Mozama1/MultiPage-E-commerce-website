import React from 'react'

const Discount = () => {
  return (
    <div className='mt-2 w-full p-4 from-blue-400 bg-gradient-to-br to-blue-900 text-white flex items-center justify-between'>
       <div>
         <p className='font-medium'>Super discount on more than 100$ USD</p>
        <p className='text-sm'>Hurry up!don't miss that discount</p>
       </div>
       <button className='bg-amber-500 text-white text-sm px-2 py-1 rounded flex items-center hover:scale-90'>shop now</button>
    </div>
  )
}

export default Discount