import { ChevronDown, Star, Stars } from 'lucide-react'
import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {
    const location = useLocation()
    const [show , setShow] = useState({catrgory:true, brand:false, features:false , price:false, condition:false,ratings:true})
    function toggle(sec){
        setShow((prev)=>({...prev,[sec]:!prev[sec]}))
    }
  return (
    <div className='md:flex flex-col  text-black bg-gray-100 font-stretch-90% text-md  hidden'> 

{/* category   */}
        <div className='border-y border-gray-200 p-3 flex flex-col justify-center font-medium text-gray-600'>
            <div className="flex items-center justify-between   text-black" onClick={()=>toggle('catrgory')}>
            <p className=''>Category</p>
            <ChevronDown className='' size={15}/>
          </div>       
    {show.catrgory && (
          <div>
             {['Tech','Interior','Cloth'].map((cates,idx)=>(
                 <Link to={`/category/${cates.toLowerCase()}`} key={idx}>
                <p className={`p-1 px-2 my-1 hover:text-blue-600 ${location.pathname === `/category/${cates.toLowerCase()}`? 'bg-blue-200 rounded-xl' : ''}`}>{cates}</p>
                </Link>))}
             <p className='text-md font-semibold text-blue-600'>See all</p>
           </div>
       )}

        </div>

{/* brand */}
        <div className='border-y border-gray-200 p-3 flex flex-col justify-center font-medium text-gray-600'>
            <div className="flex items-center justify-between   text-black" onClick={()=>toggle('brand')}>
            <p className=''>Brands</p>
            <ChevronDown className='' size={15}/>
            </div>       
       {show.brand && (
        <div>         
            {['Samsaung','Apple','Huwawi','Infinix'].map((brnd)=>(<p><input type="checkbox" className='border m-2' />{brnd}</p>
            ))}     
            <p className='text-md font-semibold text-blue-600'>See all</p>
        </div>
        )} 
        </div>

{/* Features */}
        <div className='border-y border-gray-200 p-3 flex flex-col justify-center font-medium text-gray-600'>
            <div className="flex items-center justify-between   text-black" onClick={()=>toggle('features')}>
            <p className=''>Features</p>
            <ChevronDown className='' size={15}/>
          </div>       
       {show.features && (
        <div > 
           {['metallic','Plastic Cover', '*GB RAM', 'Super Power' , 'Water proof'].map((fes)=>( 
            <p><input type="checkbox" className=' m-2' />{fes}</p>
          ))}
         <p className='text-md font-semibold text-blue-600'>See all</p>
        </div>
        )}
        </div>
        
 {/* Price range */}
        <div className='border-y border-gray-200 p-3 flex flex-col justify-center font-medium text-gray-600'>
            <div className="flex items-center justify-between   text-black" onClick={()=>toggle('price')}>
            <p>Price range</p>
            <ChevronDown className='' size={15}/>
          </div> 
{show.price && (
    <div> 
        <div className="h-2 bg-gray-200 rounded-full mb-4 space-y-2 mt-2 w-full">
          <div className="h-full w-1/2 bg-blue-500 rounded-full"></div>
        </div>
        <div className="flex gap-2 text-sm">
         <div>
             <p>Min</p>
             <input type="number" className="w-full p-1 border rounded" placeholder="0" />
         </div>
         <div>
            <p>Max</p>
             <input type="number" className="w-full p-1 border rounded" placeholder="99909" />
         </div>
        </div>
        <button className="text-sm w-full mt-3 py-2 border border-gray-300 rounded hover:bg-gray-50 text-blue-600 font-medium">
          Apply
        </button>
    </div>
)}
          </div>


{/* Condition */}
 <div className='border-y border-gray-200 p-3 flex flex-col justify-center font-medium text-gray-600'>
            <div className="flex items-center justify-between   text-black" onClick={()=>toggle('condition')}>
            <p className=''>Condition</p>
            <ChevronDown className='' size={15}/>
            </div>
     {show.condition && (
        <div>
            {['Any','Old','Brand new','Used'].map((cond)=>(
                <p><input type="radio" className='m-2'/>{cond}</p>
            ))}
        </div>
       )}        
          </div>

{/* Ratings */}

 <div className='border-y border-gray-200 p-3 flex flex-col justify-center font-medium text-gray-600'>
            <div className="flex items-center justify-between   text-black" onClick={()=>toggle('ratings')}>
            <p className=''>Ratings</p>
            <ChevronDown className='' size={15}/>
            </div>
            
        {show.ratings && (
            <div>
               <div className="flex gap-1 items-center">
                <input type="checkbox" className='appearance-none w-3.5 h-3.5 border-2 border-gray-300 rounded checked:bg-white checked:border-blue-600 checked:fill-blue-600'/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               </div>
               <div className="flex gap-1 items-center">
                <input type="checkbox" className='appearance-none w-3.5 h-3.5 border-2 border-gray-300 rounded checked:bg-white checked:border-blue-600 checked:fill-blue-600'/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               </div>
               <div className="flex gap-1 items-center">
                <input type="checkbox" className='appearance-none w-3.5 h-3.5 border-2 border-gray-300 rounded checked:bg-white checked:border-blue-600 checked:fill-blue-600'/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               </div>
               <div className="flex gap-1 items-center">
                <input type="checkbox" className='appearance-none w-3.5 h-3.5 border-2 border-gray-300 rounded checked:bg-white checked:border-blue-600 checked:fill-blue-600'/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               </div>
                <div className="flex gap-1 items-center">
                <input type="checkbox" className='appearance-none w-3.5 h-3.5 border-2 border-gray-300 rounded checked:bg-white checked:border-blue-600 checked:fill-blue-600'/>
               <Star size={20} color="orange" fill={'orange'} strokeWidth={0}/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               </div>
               <div className="flex gap-1 items-center">
                <input type="checkbox" className='appearance-none w-3.5 h-3.5 border-2 border-gray-300 rounded checked:bg-white checked:border-blue-600 checked:fill-blue-600'/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               <Star size={20} color="gray" fill={'gray'} strokeWidth={0} className='opacity-30'/>
               </div>
            </div>
        )}    
            </div>


           </div>

  )
}

export default Sidebar