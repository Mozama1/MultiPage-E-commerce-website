import { ChevronDown, ChevronUp, Globe, Menu } from 'lucide-react';
import React from 'react'
import BottomNavMenu from './BottomNavMenu';
import LanguageDropdown from './LanguageDropdown';
import ShipToDropdown from './ShipToDropdown';

const BottomNav = ({setIsLangOpen,isLangOpen,setcategories,setFlagsOpen,selectedLang,languages,setSelectedLang,flagsOpen,selectedFlag,flagsDropDown,setSelectedFlag,help,setHelp}) => {
  return (
    <div>
         <nav className="bg-white border-y border-gray-200/90 text-black hidden md:block">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className='flex justify-between  items-center px-2 '>
                
           {/* Menus of Bottom Nav */}
            <BottomNavMenu setHelp={setHelp} help={help}/>

             <div className="flex items-center justify-center gap-4 pr-5">
                <LanguageDropdown setIsLangOpen={setIsLangOpen} isLangOpen={isLangOpen} setcategories={setcategories} setFlagsOpen={setFlagsOpen} selectedLang={selectedLang} languages={languages} setSelectedLang={setSelectedLang} />
                <ShipToDropdown setFlagsOpen={setFlagsOpen} flagsOpen={flagsOpen} setcategories={setcategories} setIsLangOpen={setIsLangOpen} selectedFlag={selectedFlag} flagsDropDown={flagsDropDown} setSelectedFlag={setSelectedFlag}/> 
            </div>              
          </div>
        </div>
      </nav> </div>
  )
}

export default BottomNav