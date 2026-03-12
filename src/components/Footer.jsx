import React from 'react'
import {ShoppingCart , Facebook, Twitter, Linkedin, Instagram, Youtube ,Play} from 'lucide-react'
const Footer = () => {
  return (
    <div className=' bg-gray-200 text-black w-full flex flex-col justify-center items-center gap-5  '>
        
        <div className="flex h-50 bg-white w-full justify-center items-center text-black md:px-10 px-20 ">

            <div className=" flex-col justify-center items-start w-70 hidden lg:flex">
            <div className="flex justify-center items-center bg-white p-3 mb-3">
                    <div className="bg-blue-600 p-1.5 rounded ">
                <ShoppingCart size={20} className="text-white" />
                  </div>
              <span className=' text-blue-600  text-2xl font-bold font-stretch-50%'>Brand</span>
            </div>          
               <p className='text-sm'>Best information about the company gies here but now lorem ipsum is</p>
               <div className="flex mt-2 gap-2">
                <div className="rounded-full bg-gray-600 p-1.5 text-gray-800">
                 <Facebook size={16} strokeWidth={2} />  
                </div>
                <div className="rounded-full bg-gray-600 p-1.5 text-gray-800">
                 <Twitter size={16} strokeWidth={2} />  
                </div>
                <div className="rounded-full bg-gray-600 p-1.5 text-gray-800">
                 <Linkedin size={16} strokeWidth={2} />  
                </div>
                <div className="rounded-full bg-gray-600 p-1.5 text-gray-800">
                 <Instagram size={16} strokeWidth={2} />  
                </div>
                <div className="rounded-full bg-gray-600 p-1.5 text-gray-800">
                 <Youtube size={16} strokeWidth={2} />  
                </div>
               </div>
            </div>

             <div className="flex flex-col gap-1.5 ml-10 md:ml-20 text-sm md:text-md">
                <div className='font-bold'>About</div>
                <div >About us</div>
                <div>Find Store</div>
                <div>Categories</div>
                <div>Blogs</div>
             </div>

             <div className="md:flex flex-col gap-1.5 hidden ml-10 md:ml-20 text-sm md:text-md">
                <div className='font-bold'>Partnership</div>
                <div>About us</div>
                <div>Find Store</div>
                <div>Categories</div>
                <div>Blogs</div>
             </div>

             <div className="flex flex-col gap-1.5 ml-10 md:ml-20 text-sm md:text-md">
                <div className='font-bold'>Information</div>
                <div>help center</div>
                <div>Money refund</div>
                <div>Shipping</div>
                <div>Contact us</div>
             </div>

              <div className="flex flex-col gap-1.5 ml-10 md:ml-20text-sm md:text-md text-sm md:text-md">
                <div className='font-bold'>For users</div>
                <div>Login</div>
                <div>Register</div>
                <div>Setting</div>
                <div>My orders</div>
             </div>

             <div className="md:flex flex-col gap-1.5 hidden ml-10 md:ml-20 text-sm md:text-md text-white">
                <div className='font-bold'>get App</div>
                <div className="flex justify-center items-center  px-2 py-1 mb-3 rounded mr-1">                 
               <img src="/Misc/Group.png" alt="" />
            </div>  
            <div className="flex justify-center items-center  px-2 py-1 mb-3 rounded mr-1 text-sm md:text-md">
              <img src="public/Misc/market-button.png" alt="" />
                 </div>      
             </div>
        </div>
    </div>
  )
}

export default Footer