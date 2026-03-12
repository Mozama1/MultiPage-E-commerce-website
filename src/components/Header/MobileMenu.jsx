import React from 'react'
import dpPic from '../../../public/dp.avif'
import { CircleAlert, Globe, Grid2x2, Heart, House, Phone, ShoppingCart } from 'lucide-react'
import LanguageDropdown from './LanguageDropdown'
import MobileSearchBar from './MobileSearchBar'
const MobileMenu = ({isMobileMenuOpen,setIsMobileMenuOpen,selectedLang}) => {
  return (
    <div>
        {isMobileMenuOpen && (
        <div className={`bg-white transition-all duration-00 text-black lg:hidden  absolute top-0 px-6 ${isMobileMenuOpen? 'translate-x-0' :'-translate-x-full'}
         py-6 w-70 z-50 fixed inset-y-0 left-0 will-change-transform transform `}>
        <div className="absolute font-bold top-0 left-66 pb-2 cursor-pointer" onClick={()=>setIsMobileMenuOpen(false)}>x</div>
         <div className=' flex py-5 px-2 rounded-lg bg-gradient-to-r from-yellow-100 to-blue-200
    hover:brightness-110 transition gap-2 '>
           <div className="h-9 w-9 bg-green-600! flex items-center rounded-full overflow-hidden ">
            <img src={dpPic} alt="my pic" className='object-cover h-full w-full ' />
           </div>
           {/* <span className=" px-3 font-bold">|</span> */}
            <span className='whitespace-nowrap font-semibold font-stretch-semi-condensed text-xl mt-0.5'> Mozama Ramzan             
            </span>
         </div>
         <div className="border-t mt-5 flex flex-col py-5 border-b ">
           <div className="transition-all duration-100 flex text-gray-800 py-1.5 hover:px-2 text-md  hover:rounded hover:bg-gray-400/40 gap-2 cursor-pointer">
            <House size={21} />
            <span>Home</span>
           </div>
           <div className="transition-all duration-100 flex text-gray-800 py-1.5 hover:px-2 text-md  hover:rounded hover:bg-gray-400/40 gap-2 cursor-pointer">
           <Grid2x2 size={21}  />
            <span>Catrgories</span>
           </div>
           <div className="transition-all duration-100 flex text-gray-800 py-1.5 hover:px-2 text-md  hover:rounded hover:bg-gray-400/40 gap-2 cursor-pointer">
           <Heart size={21}  /> 
            <span>Favourites</span>
           </div>
           <div className="transition-all duration-100 flex text-gray-800 py-1.5 hover:px-2 text-md  hover:rounded hover:bg-gray-400/40 gap-2 cursor-pointer">
           <ShoppingCart size={21}/>
            <span>My Orders</span>
           </div>
         </div>
          
          <div className="transition-all duration-100  flex flex-col py-5 border-b">
            <div className="flex text-gray-800 py-1.5 hover:px-2 text-md  hover:rounded hover:bg-gray-400/40 gap-2 cursor-pointer">
           <Globe size={21}  />
            <span>{selectedLang.label} | {selectedLang.currency}</span>
           </div>
            <div className="transition-all duration-100 flex text-gray-800 py-1.5 hover:px-2 text-md  hover:rounded hover:bg-gray-400/40 gap-2 cursor-pointer">
          <Phone size={21}   /> 
            <span>Contct Us</span>
           </div>
           <div className="transition-all duration-100 flex text-gray-800 py-1.5 hover:px-2 text-md  hover:rounded hover:bg-gray-400/40 gap-2 cursor-pointer">
           <CircleAlert size={21} />
            <span>About Us</span>
           </div>
          </div>
 
     <div className=" flex flex-col py-5 ">
      <div className="transition-all duration-100 flex text-gray-800 gap-2 text-md pt-2 hover:text-blue-500 cursor-pointer">User Agreement</div>
      <div className="transition-all duration-100 flex text-gray-800 gap-2 text-md pt-2 hover:text-blue-500 cursor-pointer">Partnership</div>
     <div className="transition-all duration-100 flex text-gray-800 gap-2 text-md pt-2 hover:text-blue-500 cursor-pointer">Privacy Policy</div>
     
     </div>
        </div>
      )}
    </div>
  )
}

export default MobileMenu