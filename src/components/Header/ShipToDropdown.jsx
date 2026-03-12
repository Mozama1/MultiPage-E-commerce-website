import { ChevronDown } from 'lucide-react';
import React from 'react'

const ShipToDropdown = ({setFlagsOpen,flagsOpen,setcategories,setIsLangOpen,selectedFlag,flagsDropDown,setSelectedFlag}) => {
  return (
    
        <div className='flex items-center gap-2' onClick={()=>{setFlagsOpen(!flagsOpen);setcategories(false);setIsLangOpen(false)}}>              
                    <span>Ship to</span>
                <div className="h-5 w-5 flex items-center">
                    <img src={selectedFlag.countFlag} alt={selectedFlag.code} />
                </div> 
                <ChevronDown size={16}/>
                <div >                   
                       {flagsOpen && (
                        <div className="bg-white text-black absolute h-40  w-50  top-28 right-22 z-100 overflow-y-auto overflow-x-hidden rounded">
                            {flagsDropDown.map((abc,idx)=>(
                         <button key={idx} className={`flex items-center  gap-2 border-b-gray-600 hover:text-white py-1 w-50 px-4 hover:bg-gray-500 border-t-0 ${selectedFlag.countFlag === abc.countFlag ? 'bg-gray-500 text-white' : ''} `}
                         onClick={()=>{setSelectedFlag(abc); setFlagsOpen(false)}}
                        >
                           <div className='flex items-center w-5 h-5'> 
                            <img src={abc.countFlag} alt={abc.code} />
                          </div>
                             <span className='text-sm'>{abc.name}</span>
                        </button>                       
                       )
                    )}
                        </div>
                       )}
                </div>     
              </div>
  )
}

export default ShipToDropdown