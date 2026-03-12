import React from 'react'
const SuppliersData=[
    {
        region:'UAE',name:'koko.com',image:'/flags/AE.png'
    },
    {
        region:'Chine',name:'bananay.com',image:'/flags/CN.png'
    },
    {
        region:'Dubai',name:'emrsaj.com',image:'/flags/DE.png'
    },
    {
        region:'Denmark',name:'snowball.com',image:'/flags/DK.png'
    },
    {
        region:'france',name:'shugaf.com',image:'/flags/FR.png'
    },
    {
        region:'Greenland',name:'livelife.com',image:'/flags/GB.png'
    },
    {
        region:'Italy',name:'happycoc.com',image:'/flags/IT.png'
    },
    {
        region:'Russia',name:'oidbh.com',image:'/flags/RU.png'
    },
]
const SuppliersSection = () => {
  return (
    <div className='text-black p-2 '>
        <h1 className='font-semibold text-gray-700'>Suppliers by region</h1>
        <div className="mt-2 md:grid md:grid-cols-4 flex  overflow-x-scroll 
        [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full
        [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:md:hidden">
{SuppliersData.map((sups,idx)=>{
    return(
        <div key={idx} className='p-2 flex gap-3'>
         <div className="h-8 my-auto">
             <img src={sups.image} alt={sups.name} className='h-6 '/>
         </div>
           <div>
             <h1 className='font-medium'>{sups.region}</h1>
            <h3 className='text-gray-800 text-sm '>{sups.name}</h3>
           </div>
        </div>
    )
})}
        </div>
    </div>
  )
}

export default SuppliersSection