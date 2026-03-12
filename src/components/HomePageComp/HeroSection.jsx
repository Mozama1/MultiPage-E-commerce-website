// Hero.jsx
import React, { useState } from 'react';
import HeroImg from  '../../../public/hero.png'
import dp from '../../../public/dp.avif'
import { Link } from 'react-router-dom';
const categories = [
  'Tech',
  'Cloth',
  'Interior',
  'Beauty',
  'Grocery',
  'Interior',
  'Tech',
  'Cloth',
  'Interior',
];

function HeroSection() {

//  const [selectedCategory, setSelectedCategory] = useState('Tech'); // default shows Tech
//  {Products.flatMap(product => product.category || []).map((cates,idx)=>{
//                   // const slug = cates.toLowerCase(); // tech, cloth, interior, ...
//                     return(
//                       <Link to={`/category/${cates.toLowerCase()}`} key={idx}>
//                         <li 
//                          className={`
//                           text-black p-2 rounded flex flex-row hover:bg-gray-200  text-lg 
//                          `}>
//                           <a href="" className=''>{cates}</a>     
//                         </li>
//                       </Link>                       
//                     )
//                 })}

  return (
    <section className=" container mx-auto p-0 ">

        <div className="  ">
             <div className="border grid md:grid-cols-12 md:mt-2 gap-6 grid-cols-1 container md:bg-white md:p-3 ">

            <aside className="hidden lg:block col-span-3 pl-4  font-semibold ">
             <ul className="">
                {categories.map((cates,idx)=>{
                  // const slug = cates.toLowerCase(); // tech, cloth, interior, ...
                    return(
                      <Link to={`/category/${cates.toLowerCase()}`} key={idx}>
                        <li 
                         className={`
                          text-black p-2 rounded flex flex-row hover:bg-gray-200  text-lg 
                         `}>
                          <a href="" className=''>{cates}</a>     
                        </li>
                      </Link>                       
                    )
                })}
             </ul>
             </aside>

             <div className="md:col-span-9  relative lg:col-span-7  overflow-hidden col-span-1 aspect-[16/10] md:aspect-auto">
              
                 <img src={HeroImg} alt="" className='h-full w-full object-cover absolute inset-0' />
                 <div className='absolute top-1/2 -translate-y-1/2 left-10 text-black'>
                    <p className=" md:text-3xl text-xl">Latest Trending</p>
                    <p className="md:text-2xl text-xl font-bold mt-2">Electronics Items</p>
                    <button className='bg-white cursor-pointer hover:scale-90 hover:bg-blue-600 hover:text-white rounded md:p-2 py-1 px-2 mt-2 md:text-sm text-[0.7rem]'>Learn more</button>
                 </div>                  
               
             </div>

             <div className="lg:col-span-2 md:col-span-3 md:grid grid-rows-7 hidden ">

                <div className=" row-span-3 bg-blue-100 rounded  items-center justify-center  px-4 py-5 space-y-3  shadow-lg text-gray-800">
               <div className="flex gap-2 font-semibold  items-center ">
                <div className="h-7 w-7">
                    <img src={dp} alt="" className='object-cover w-full h-ful'/>
                </div>
                 <p>Hi, Lets start</p>
               </div>
               <div className="cursor-pointer hover:scale-95 bg-white text-blue-700 py-1 text-center font-semibold shadow-lg">Join now</div>
                <div className="cursor-pointer hover:scale-95 text-white bg-blue-700 py-1 text-center font-semibold shadow-lg">Join now</div>
                </div> 

                <div className="row-span-2 shadow-lg bg-orange-600 rounded text-white font-semibold mt-2 p-2 ">
                    Get US $10 off <br></br> with a new <br></br>supplier
                </div>
                 <div className="row-span-2 shadow-lg bg-blue-400 rounded text-white font-semibold mt-2 p-2 ">
                    Send quotes with<br></br> supplier <br></br>preferences
                </div>
                
                </div>
                
         </div>
        </div>
    </section>
  );
}

export default HeroSection;