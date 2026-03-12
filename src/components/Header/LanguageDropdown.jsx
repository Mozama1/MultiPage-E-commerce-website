import { ChevronDown, ChevronUp, Globe } from 'lucide-react';
import React from 'react'

const LanguageDropdown = ({setIsLangOpen,isLangOpen,setcategories,setFlagsOpen,selectedLang,languages,setSelectedLang}) => {
  return (
    <div className="relative bg-white text-black">
              <button
                className="flex items-center gap-1 text-sm hover:text-gray-700 focus:outline-none"
                onClick={() => {setIsLangOpen(!isLangOpen);setcategories(false);setFlagsOpen(false)}}
              >
                <Globe size={18} />
                <span className="hidden sm:inline">
                  {selectedLang.label} - {selectedLang.currency}
                </span>
                {isLangOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}                

              </button>

              {isLangOpen && (
                <div className="bg-white text-black absolute top-8 right-0 w-64  border border-gray-700 rounded-md shadow-xl z-50 ">
                  <div className="py-1 max-h-80 overflow-y-auto">
                    {languages.map((lang) => (
                      <button                      
                        className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-700 hover:text-white flex items-center justify-between
                          ${selectedLang.code === lang.code ? 'bg-gray-700 text-white' : ''}`}
                        onClick={() => {
                          setSelectedLang(lang);
                          setIsLangOpen(false);
                        }}>                     
                        <span>{lang.label} - {lang.currency}</span>
                        {selectedLang.code === lang.code && (
                          <span className="text-blue-400 text-xs">✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
            </div>
  )
}

export default LanguageDropdown