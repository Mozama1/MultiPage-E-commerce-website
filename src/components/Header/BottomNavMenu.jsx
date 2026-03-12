import { AlignLeft, ChevronDown, Menu } from 'lucide-react'
import React, { useState } from 'react'
import ClickAwayListener from 'react-click-away-listener'
import { Link } from 'react-router-dom'

const BottomNavMenu = ({help,setHelp}) => {
  // const [help,setHelp] = useState(false)
  return (
    <ClickAwayListener onClick={()=>setHelp(false)}>
    <div>
        <div className="flex items-center h-12  whitespace-nowrap gap-6 text-sm bg-white text-black">
             
            <a href='#hero' className="flex items-center gap-1 hover:text-blue-400">
              <AlignLeft size={25} className='pr-2'/> All category
            </a>
          <a href="#offer" className="hover:text-blue-400 cursor-pointer" >Hot offers</a>
            {/* <a href="#" className="hover:text-blue-400 cursor-pointer">Gift boxes</a>
            <a href="#" className="hover:text-blue-400 cursor-pointer">Projects</a> */}
            <a href="#recommended" className="hover:text-blue-400 hidden lg:block cursor-pointer">
              Menu item
              </a>
            
            <div className="relative group hidden lg:block">
              <button className="flex items-center gap-1 hover:text-blue-400" onClick={(e) => {
                e.stopPropagation() // ← prevents click from immediately triggering onClickAway
                setHelp(!help)
              }} >
                Help <ChevronDown size={14} />
              </button>
              
            </div> 
            {help && (
              <div className="absolute bg-white top-28 left-65 block shadow-md">
                <a href="mailto:shop@gmail.com" className='block p-2 hover:bg-gray-300 cursor-pointer'>Email:shop@gmail.com</a>
                <a href='tel:+21 00 321' className='block p-2 hover:bg-gray-300 cursor-pointer'>Helpline:+21 00 321</a>
              </div> 
            )}                      
            </div> 
    </div>
    </ClickAwayListener>
    
  )
}

export default BottomNavMenu