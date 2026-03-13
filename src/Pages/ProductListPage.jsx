import React, { useState } from 'react'
import Sidebar from '../components/ProductListComponent/Sidebar'
import TopBar from '../components/ProductListComponent/TopBar'
import GridView from '../components/ProductListComponent/GridView'
import ListView from '../components/ProductListComponent/ListView'
import { Link, useParams } from 'react-router-dom'

const ProductListPage = ({Products}) => {
    const { category} = useParams();
    // const normalizedCategory = category.toLowerCase();
    const filteredProducts = Products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
     const [list, setList] = useState(true)
    
  return (
    <div>
       {filteredProducts.length > 0 ? (
    <div className='bg-gray-100 text-black flex lg:px-25 w-full md:gap-5 md:py-2  mt-36 md:mt-28 '>
      <div className=''>
            <Sidebar/>
        </div>
        
        <div className='flex flex-col md:p-5 p-2 pt-0 md:pt-5  mx-auto w-full'>
           <Link to="/"className="hidden w-20 mt-3 md:inline-block bg-gradient-to-tl from-yellow-200 to-blue-600 from-purple-300 text-white px-2 py-1  rounded-lg hover:from-purple-500 mb-2 text-sm cursor-pointer hover:scale-95 transition-all duration-500">
            ← Back
          </Link>
             <TopBar list={list} setList={setList}/>
             {!list && <GridView filteredProducts={filteredProducts}/>}
             {list && <ListView filteredProducts={filteredProducts}/>}
            
        </div>
    </div> ) :  (
        <p className='text-red-600 h-screen w-full flex items-center justify-center'>No products found in this category.</p>
        
      )}
      </div>
  )
}

export default ProductListPage