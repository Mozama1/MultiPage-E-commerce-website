import { useState } from 'react';
import ClickAwayListener from 'react-click-away-listener';
import SearchBar from './SearchBar';
import HeaderIcons from './HeaderIcons';
import BottomNav from './BottomNav';
import MobileMenu from './MobileMenu';
import MobileSearchBar from './MobileSearchBar';
import Logo from './Logo';
import { Link, useLocation } from 'react-router-dom';
const languages = [
  { code: 'en', label: 'English', currency: 'USD' },
  { code: 'ur', label: 'Urdu', currency: 'PKR' },
  { code: 'ar', label: 'Arabic', currency: 'AED' },
  { code: 'hi', label: 'Hindi', currency: 'INR' },
  { code: 'fr', label: 'French', currency: 'EUR' },
  { code: 'de', label: 'German', currency: 'EUR' },
  { code: 'zh', label: 'Chinese', currency: 'CNY' },
  { code: 'ja', label: 'Japanese', currency: 'JPY' },
];
const flagsDropDown = [
{countFlag: '/images/flags/Property 1=AU.png',name: 'United States',code: 'us'},
  {countFlag: '/images/flags/Property 1=CN.png',
    name: 'France',
    code: 'fr'
  },
  {
    countFlag: '/images/flags/Property 1=DE.png',
    name: 'Germany',
    code: 'de'
  },
  {
    countFlag: '/images/flags/Property 1=AE.png',
    name: 'United Arab Emirates',
    code: 'ae'
  },
  {
    countFlag: '/images/flags/Property 1=DK.png',
    name: 'China',
    code: 'cn'
  },
  {
    countFlag: '/images/flags/Property 1=FR.png',
    name: 'Japan',
    code: 'jp'
  },
  {
    countFlag: '/images/flags/Property 1=IT.png',
    name: 'Italy',
    code: 'it'
  },
  {
    countFlag: '/images/flags/Property 1=GB.png',
    name: 'United Kingdom',
    code: 'gb'
  },
  {
    countFlag: '/images/flags/Property 1=RU.png',
    name: 'Russia',
    code: 'ru'
  },
  {
    countFlag: '/images/flags/Property 1=US.png',
    name: 'Saudi Arabia',
    code: 'sa'
  }
];

export default function Header({Products}) {
  const location = useLocation();
  //BottomNav Menu
  const [help,setHelp] = useState(false)
//Dropdowns
  const [isLangOpen, setIsLangOpen] = useState(false);
 const [categories, setcategories] = useState(false)
 const [flagsOpen, setFlagsOpen]=useState(false)
//
  const [selectedLang, setSelectedLang] = useState(languages[0]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
   const [selectedFlag, setSelectedFlag] = useState(flagsDropDown[0])
  return (
    <ClickAwayListener
    onClickAway={()=>{setFlagsOpen(false); setIsLangOpen(false);setIsMobileMenuOpen(false) ; setHelp(false)} }>
    <header className="bg-white text-black fixed w-full top-0 left-0 right-0 z-50 border-b border-gray-200 ">
      {/* Top bar with logo + search + icons */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
      <div className="flex items-center justify-between h-16">

    {/* Logo*/}
    <Logo setIsMobileMenuOpen={setIsMobileMenuOpen} isMobileMenuOpen={isMobileMenuOpen}/>

    {/* Search bar - sdesktop */}
    <SearchBar  setcategories={setcategories} setIsLangOpen={setIsLangOpen} setFlagsOpen={setFlagsOpen} categories={categories}/>

    {/* Right icons  */}
    <HeaderIcons/>
        </div>
      </div>

     {/* Bottom navigation bar (All category, Hot offers, etc.) */}
     <BottomNav setIsLangOpen={setIsLangOpen} isLangOpen={isLangOpen} setcategories={setcategories}setFlagsOpen={setFlagsOpen} selectedLang={selectedLang} languages={languages} setSelectedLang={setSelectedLang} flagsOpen={flagsOpen} selectedFlag={selectedFlag} flagsDropDown={flagsDropDown}setSelectedFlag={setSelectedFlag} setHelp={setHelp} help={help} />

      {/* Mobile menu (only visible on small screens when hamburger clicked) */}
      <MobileMenu  isMobileMenuOpen={isMobileMenuOpen} setIsMobileMenuOpen={setIsMobileMenuOpen} selectedLang={selectedLang}/>

      {/* mobile search bar view */}
       <MobileSearchBar />

      {/* mobile view  animate-in fade-in slide-in-from-bottom-6 duration-500 fill-mode-forwards 
    animate-pulse
     animate-bounce
    animate-ping */}
      <div className=" h-auto -mt-1 sm:mt-0 p-1 pb-2 flex md:hidden md:px-9 px-3.5 sm:px-5 gap-1.5 sm:gap-3 items-center overflow-x-scroll  sm:justify-center 
    [&::-webkit-scrollbar-thumb]:bg-blue-100 [&::-webkit-scrollbar-thumb]:rounded-full
    [&::-webkit-scrollbar-thumb]:border [&::-webkit-scrollbar-thumb]:border-blue-500
    [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar]:lg:hidden [&::-webkit-scrollbar]
    "  >
        <Link to={'/'}>
        <div className="cursor-pointer bg-gray-200 py-1 px-2 rounded text-black whitespace-nowrap snap-start  sm:text-[15px]  text-sm font-bold  sm:font-semibold transition-all hover:bg-blue-600 hover:text-white" >All Categories</div>
        </Link>
        {[...new Set(Products.map(item => item.category))].map((catt,idx)=>(
          <Link key={idx} to={`/category/${catt.toLowerCase()}`}>       
           <div className={`transition-all hover:bg-blue-600 hover:text-white snap-start py-1.5 px-2 rounded text-blue-600 sm:text-[15px]  text-sm font-bold  sm:font-semibold cursor-pointer  ${location.pathname === `/category/${catt.toLowerCase()}` ? 'transition-all bg-blue-600 text-white' : 'text-blue-600  bg-blue-100'}`}>{catt}</div>
       </Link>
        ))}       
      </div>
    </header>
    </ClickAwayListener>
  );
}