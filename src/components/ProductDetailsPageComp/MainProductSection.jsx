import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
// import { Star, Star } from 'react-icons/fa';
import { Check, Globe, Heart, MessageSquareText, ShieldCheck, Star, StarIcon, Stars, TruckElectric } from 'lucide-react';
import { useCart } from '../../context/CartContext';


const MainProductSection = ({Products}) => {
  const { id } = useParams();
  const product = Products.find((p) => p.id === Number(id));
  const {addToCart} = useCart();
  const navigate = useNavigate();

 function handleAddToCart(){
    addToCart(product)
    navigate('/cart')
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-red-600 mb-4">Product Not Found</h2>
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
  <div className=' bg-gray-100 text-black'>


    <div className=" lg:grid lg:grid-cols-5 lg:space-y-1  bg-white  md:p-3 space-y-6 border border-gray-200 rounded">
      
        <div className="gap-3 col-span-2 flex flex-col  bg-white  ">

     <div className="h-73 border border-gray-300 md:shadow-gray- md:shadow flex items-center justify-center">
         <img src={product.image} alt={product.cost} className='object-contain h-60 w-60 p-3' />
     </div>

     <div className="  md:grid  md:grid-cols-5 gap-2 hidden">
        <div className="aspect-square border border-gray-300 shadow-gray- shadow">
            <img src={product.image} alt="" className='p-1 object-contain brightness-200' />
        </div>
        <div className="aspect-square  border border-gray-300 shadow-gray- shadow">
            <img src={product.image} alt="" className='p-1 object-contain brightness-20' />
        </div>
        <div className="aspect-square  border border-gray-300 shadow-gray- shadow">
            <img src={product.image} alt="" className='p-1 object-contain brightness-100' />
        </div>
        <div className="aspect-square  border-gray-300 shadow-gray- shadow">
            <img src={product.image} alt="" className='p-1 object-contain brightness-60' />
        </div>
        <div className="aspect-square border border-gray-300 shadow-gray- shadow ">
            <img src={product.image} alt="" className='p-1 object-contain brightness-40 saturate-200' />
        </div>
     </div>
     <div className="lg:flex gap-2  w-full hidden">
           
           <div className="flex gap-2 md:w-auto w-3/4 text-sm ">
            <button className="flex items-center justify-center bg-blue-600 text-white px-2 rounded-md font-medium hover:scale-90 cursor-pointer hover:bg-white hover:border-blue-500 hover:text-blue-500 hover:border transition-all duration-300" onClick={handleAddToCart}>Add to cart</button>
           <button className="flex items-center justify-center bg-yellow-400/80 text-white py-0.5 md:px-2 rounded-md font-medium hover:scale-90 cursor-pointer hover:bg-orange-400 transition-all duration-300 px-2" >Buy now</button>
           </div>
           <button className='flex items-center justify-center border-2 rounded-md border-red-600 p-2 text-red-600 hover:text-red-600 hover:border-red-600 transition-all duration-300 hover:rotate-360 '><Heart className='hover:fill-red-500 cursor-pointe transition-all duration-300 hover:scale-150'/></button>
         </div>      
    </div>

    <div className="gap-2 flex flex-col px-3  md:py-3 col-span-2 text-black mr-5">
      

        <div className="flex justify-between items-center">
          {/* for mobile */}
          <p className="md:text-lg font-semibold lg:hidden">{product.caption}</p>
           {/* for mobile */}
          <div className="flex gap-1 items-center justify-center">
           {product.inStock === "In stock" && (<Check className='text-green-600 mt-0.5 size-4 md:size-5 ' size={16}/>)}
           <p className={` text-[12px] md:text-sm font-medium ${product.inStock ==='In stock'? 'text-green-600 ' : "text-red-600 "}`}>{product.inStock}</p>
        </div>       
        </div>       

         <p className="text-lg font-semibold hidden lg:flex">{product.caption}</p>

         <div className="flex justify-between text-[12px] font-sans text-gray-600">
          <span className='flex items-center justify-center'><StarIcon size={10}  color='orange' fill="orange" /><StarIcon size={10}  color='orange' fill="orange"/><StarIcon size={10}  color='orange' fill="orange"/><StarIcon size={10} /><StarIcon size={10} /><span>{product.rating}</span></span>
          <span className='flex items-center justify-center'><MessageSquareText size={14} /><span>123 reviews</span></span>
           <span className='flex items-center justify-center'><TruckElectric size={14}  /><span>123 reviews</span></span>
         </div>
{/* for mobile */}
       <div className="flex items-center gap-1 md:hidden">
        <div className="font-medium   text-red-600">{product.cost}$USD</div>
        <div className="text-gray-500 text-[11px] ">(200-400pcs)</div>
       </div>
{/* for mobile */}
 {/* for mobile */}
         <div className="flex gap-2 lg:hidden justify-between md:justify-around w-full">
           
           <div className="flex gap-2 md:w-auto w-3/4 text-sm">
            <button className="flex items-center justify-center bg-blue-600 text-white w-50 py-0.5 md:px-2  rounded-md font-medium hover:scale-90 cursor-pointer hover:bg-white hover:border-blue-500 hover:text-blue-500 hover:border transition-all duration-300" onClick={handleAddToCart}>Add to cart</button>
           <button className="flex items-center justify-center bg-yellow-400/80 text-white w-50 py-0.5 md:px-2 rounded-md font-medium hover:scale-90 cursor-pointer hover:bg-orange-400 transition-all duration-300">Buy now</button>
           </div>
           <button className='flex items-center justify-center border-2 rounded-md border-red-600 p-2 text-red-600 hover:text-red-600 hover:border-red-600 transition-all duration-300 hover:rotate-360 '><Heart className='hover:fill-red-500 cursor-pointe transition-all duration-300 hover:scale-150'/></button>
         </div>        
{/* for mobile */}

          <div className=" hidden md:flex justify-between text-md font-sans text-black bg-orange-100/60 rounded p-2">
            <div className=''>
              <p className='font-medium text-red-600'>$98.000</p>
              <p className='text-sm text-gray-500'>50-100pcs</p>
            </div>
             <div className='pl-2 border-l'>
              <p className='font-medium '>$90.000</p>
              <p className='text-sm text-gray-500'>224-98pcs</p>
            </div>
            <div className='pl-2 border-l'>
              <p className='font-medium '>$90.000</p>
              <p className='text-sm text-gray-500'>224-98pcs</p>
            </div>       
          </div>

          <div className="md:flex text-black  w-full text-sm border-b pb-3 border-gray-300 hidden ">
              <p className='w-[40%] text-gray-400'>Price:</p>
              <p className='w-[60%]  text-gray-500 font-medium'>{product.cost}$USD</p>
            </div>

          

           <div className="space-y-2 text-black  w-full text-sm border-b pb-3 border-gray-300 ">
             <div className="flex">
               <p className='w-[40%] text-gray-400'>Type:</p>
              <p className='w-[60%]  text-gray-500 font-medium'>Demanded</p>
             </div>
             <div className="flex">
               <p className='w-[40%] text-gray-400'>Material:</p>
              <p className='w-[60%]  text-gray-500 font-medium'>Premium quality</p>
             </div>
             <div className="flex">
               <p className='w-[40%] text-gray-400'>Design:</p>
              <p className='w-[60%]  text-gray-500 font-medium'>Artistic</p>
             </div>
          </div> 

{/* for mobile */}
<div className='lg:hidden text-sm'>
  <b className='text-gray-500'>Description:</b>
  <p className='text-gray-500'>{product.description} <br /><p className='font-medium text-blue-500'>read more</p></p></div>
{/* for mobile */}

          <div className="space-y-2 text-black  w-full text-sm pb-3 hidden md:block">
             <div className="flex">
               <p className='w-[40%] text-gray-400'>Customization:</p>
              <p className='w-[60%]  text-gray-500 font-medium'>Available</p>
             </div>
             <div className="flex">
               <p className='w-[40%] text-gray-400'>Protection:</p>
              <p className='w-[60%]  text-gray-500 font-medium'>Double packing</p>
             </div>
             <div className="flex">
               <p className='w-[40%] text-gray-400'>Warentee:</p>
              <p className='w-[60%]  text-gray-500 font-medium'>1 year</p>
             </div>
          </div>    

    </div>
             <div className="mx-2 border border-gray-300/70 rounded-md md:h-80 px-2 py-2 md:py-5 text-sm flex flex-col gap-2 shadow">

              <div className="flex gap-1 pb-5 border-b border-gray-300">
                <div className="flex items-center justify-center w-10 h-10 rounded-md bg-green-300/60"><b className='text-green-400 self-center'>M</b>
                </div>
                 <b>Supplier<br></br> Guanji tranding LCC</b>
              </div>
          
             <div className="flex md:flex-col flex-row gap-2 justify-between md:justify-center items-center md:items-start">

               <div className="flex  mt-2 text-gray-500 md:gap-5 gap-1 items-center justify-center">
                <img src="/flags/AE.png" alt="" className='md:h-5 md:w-7 h-3 w-5' />
                <p className='hidden md:block'>Germany, Berlin</p>
                <p className='md:hidden'>Germany</p>
              </div>
              <div className="flex  text-gray-500 md:gap-5 gap-1 items-center justify-center">
                <ShieldCheck  className='md:h-5 md:w-5 h-4 w-3' />
                <p className='hidden md:block'>Verified Seller</p>
                <p className='md:hidden'>Verified</p>
              </div>
              <div className="flex text-gray-500 md:gap-5 gap-1 items-center justify-center">
                <Globe  className='md:h-5 md:w-5 h-4 w-3' />
                <p className='hidden md:block'>Worldwide shipping</p>
                <p className='md:hidden'>Worldwide</p>
              </div>
             </div>

              <button className="mt-5 md:flex items-center justify-center bg-blue-600 text-white w-full p-2 rounded-md font-medium hover:scale-90 hidden">
                Send inquirey
              </button>
               <button className="md:flex items-center justify-center text-blue-600 bg-white w-full p-2 rounded-md font-medium hover:scale-90 border border-blue-600 hidden ">
                Sender's profile
              </button>
               
             </div>
</div>
</div>
  );
};

export default MainProductSection;