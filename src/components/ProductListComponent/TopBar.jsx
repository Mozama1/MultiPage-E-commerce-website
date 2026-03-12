import { Check, FunnelPlus, Grid, Grid2X2, Grid3X3, List, SlidersHorizontal } from 'lucide-react'

const TopBar = ({list,setList}) => {
   
  return (
    <div className='w-full bg-white p-2 flex justify-between items-center border-gray-200 border'>
      <div className='hidden md:block'>
        1213items found
      </div>
     {/* mobile */}
      <div className='md:hidden border border-gray-200 flex items-center justify-center p-2 rounded text-gray-700 font-medium'>
        sort: Newest <SlidersHorizontal color={'gray'} size={22}  className='pl-2'/>
      </div>
        {/* mobile */}
      <div className='md:flex gap-1 items-center text-sm hidden '>
        <Check className='text-blue-600' size={16}/><p>Verified only</p>
      </div>
        {/* mobile */}
        <div className='md:hidden border border-gray-200 flex items-center justify-center p-2 rounded text-gray-700 font-medium'>
        Filter (3)<FunnelPlus color={'gray'} size={22}  className='pl-2'/> 
      </div>
          {/* mobile */}
       <div className="flex border border-gray-200 ">
         <p onClick={()=>setList(true)} className='p-1 border-r border-gray-200 hover:scale-95 hover:cursor-pointer '><List className={`${list=== true? 'text-green-500': 'text-gray-500'} hover:text-green-500`}/></p>
        <p onClick={()=>setList(false)} className='p-1  hover:scale-95 hover:cursor-pointer'><Grid3X3 className={`${list=== false? ' text-green-500': 'text-gray-500'} hover:text-green-500`} /></p>
       </div>
       
    </div>
  )
}

export default TopBar