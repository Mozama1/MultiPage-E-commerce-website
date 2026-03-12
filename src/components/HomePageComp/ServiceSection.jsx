import { Heart , Link} from 'lucide-react'
import React from 'react'
const serviceData=[
   {
     img:'/backgrounds/1.png',
     icon:<Heart/>,
     text:'Source from Industry Hubs'
   },
    {
     img:'/backgrounds/2.png',
     icon:<Link/>,
     text:'Customize Your Products'
   },
    {
     img:'/backgrounds/3.png',
     icon:<Link/>,
     text:'Fast, reliable shipping by ocean or air'
   },
    {
     img:'/backgrounds/4.png',
     icon:<Link/>,
     text:'Product monitoring and inspection'
   },
]
const ServiceSection = () => {
  return (
    <div>
    <div className='md:text-xl text-lg font-medium text-black mt-3 '>Service Section</div>
    <div className=' mt-3 flex gap-3 items-center justify-between text-black overflow-x-scroll 
    [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full
    [&::-webkit-scrollbar-thumb]:border [&::-webkit-scrollbar-thumb]:border-gray-100
    [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:lg:hidden w-full'>
        
       {serviceData.map((serv,idx)=>{
        return(
    
         <div  key={idx} className="h-53 border-gray-200/70 border flex flex-col w-50 lg:w-1/4 bg-white relative">
            
         <div className="flex h-33 w-full ">
            <img src={serv.img} alt="" className='  w-full h-full bg-black/90' />           
         </div>

          <div className='absolute bottom-15 right-6 bg-blue-300 border border-white rounded-full h-10 w-10 flex items-center justify-center '>{serv.icon}</div>

        <h1 className='mt-3 font-medium px-3 w-50 text-gray-700'>{serv.text}</h1>
                  
        </div>
   
        )
       })}


    </div>
    </div>
  )
}

export default ServiceSection