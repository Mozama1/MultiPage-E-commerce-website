import React from 'react';
import { useParams, Link } from 'react-router-dom';
// import { Star, Star } from 'react-icons/fa';
import { Check, Globe, Heart, MessageSquareText, ShieldCheck, Star, StarIcon, Stars, TruckElectric } from 'lucide-react';

// const Products = [
//   {id:1,image:'/tech/watch.png',name:'watch',off:15,caption:'The trendy stainless watch',rating:4.8,cost:45,inStock:"In stock",description:'Elegant stainless steel watch with minimalist design and long battery life.'},
//   {id:2,image:'/tech/laptop.png',name:'Laptop',off:12,caption:'The fast working laptop',rating:4.6,cost:780,inStock:"In stock",description:'Powerful 16GB RAM laptop perfect for multitasking and light gaming.'},
//   {id:3,image:'/tech/camera.png',name:'Camera',off:20,caption:'Beautiful black camera',rating:4.9,cost:320,inStock:"stock out",description:'Mirrorless camera with 4K video and excellent low-light performance.'},
//   {id:4,image:'/tech/headphone2.png',name:'Headphone',off:18,caption:'Viral matte headphones',rating:4.7,cost:68,inStock:"In stock",description:'Over-ear wireless headphones with deep bass and 30-hour playtime.'},
//   {id:5,image:'/tech/phone.png',name:'Mobile',off:25,caption:'Best trend thing',rating:4.5,cost:299,inStock:"In stock",description:'Slim smartphone with AMOLED display and fast charging support.'},
//   {id:6,image:'/interior/sofa.png',name:'sofa',off:22,caption:'Cozy & Comfy vibes',rating:4.4,cost:420,inStock:"In stock",description:'Modern 3-seater sofa with soft fabric and sturdy wooden frame.'},
//   {id:7,image:'/interior/lamp.png',name:'lamp',off:10,caption:'Wood made lamp',rating:4.2,cost:38,inStock:"In stock",description:'Handcrafted wooden table lamp with warm ambient lighting.'},
//   {id:8,image:'/interior/mug.png',name:'Kitchen dishes',off:8,caption:'Dish you must have in kitchen',rating:4.1,cost:24,inStock:"In stock",description:'Set of 6 ceramic mugs with modern matte finish and comfortable grip.'},
//   {id:9,image:'/interior/pot.png',name:'Pot',off:30,caption:'Sand natural pot',rating:4.3,cost:19,inStock:"In stock",description:'Handmade terracotta pot ideal for indoor plants or kitchen storage.'},
//   {id:10,image:'/interior/juicer.png',name:'Kitchen juicer',off:17,caption:'Power up your kitchen',rating:4.6,cost:85,inStock:"stock out",description:'Powerful citrus juicer with pulp control and easy-clean design.'},
//   {id:11,image:'/interior/mixer.png',name:'Mixer',off:14,caption:'Fastest and cheapest',rating:4.5,cost:110,inStock:"In stock",description:'700W mixer grinder with 3 stainless steel jars for daily use.'},
//   {id:12,image:'/interior/chair.png',name:'Home Appliance',off:19,caption:'you must get this',rating:4.0,cost:145,inStock:"In stock",description:'Ergonomic office chair with breathable mesh back and adjustable height.'},
//   {id:13,image:'/interior/lamp.png',name:'Decor',off:35,caption:'make environment fresh',rating:4.7,cost:29,inStock:"In stock",description:'Modern LED floor lamp with touch dimmer and adjustable brightness.'},
//   {id:14,image:'/tech/watch.png',name:'Smart Watch',off:28,caption:'Best Quality watch ever',rating:4.8,cost:89,inStock:"In stock",description:'Smartwatch with heart rate monitor, sleep tracking and IP68 waterproof.'},
//   {id:15,image:'/tech/camera.png',name:'Camera',off:32,caption:'Good time can be captured!',rating:4.9,cost:450,inStock:"In stock",description:'Compact vlogging camera with flip screen and 4K recording.'},
//   {id:16,image:'/tech/headphone2.png',name:'Headphones',off:26,caption:'Dont miss it out',rating:4.6,cost:59,inStock:"stock out",description:'Noise-cancelling wireless earbuds with 28 hours total playtime.'},
//   {id:17,image:'/tech/thermos.png',name:'Thermos',off:20,caption:'Now you cant drink cold tea',rating:4.4,cost:34,inStock:"In stock",description:'500ml stainless steel thermos keeps drinks hot/cold for 12+ hours.'},
//   {id:18,image:'/tech/headphone1.png',name:'Gaming Headphones',off:23,caption:'do win the game',rating:4.7,cost:92,inStock:"In stock",description:'RGB gaming headset with 7.1 surround sound and noise-canceling mic.'},
//   {id:19,image:'/tech/laptop.png',name:'Laptop',off:15,caption:'long time running',rating:4.5,cost:920,inStock:"In stock",description:'15.6" gaming laptop with RTX graphics and high refresh rate display.'},
//   {id:20,image:'/tech/phone2.png',name:'Tablet',off:18,caption:'get a bigger screen',rating:4.6,cost:280,inStock:"In stock",description:'10.5-inch tablet with stylus support and long battery life.'},
//   {id:21,image:'/tech/phone.png',name:'iphone 11',off:24,caption:'You skip ! you regret!',rating:4.8,cost:499,inStock:"stock out",description:'Refurbished iPhone 11 with dual camera and powerful A13 chip.'},
//   {id:22,image:'/cloth/shirt3.png',name:'T-shirts',off:40,caption:'Restocked the most demanded article',rating:4.3,cost:22,inStock:"In stock",description:'Premium cotton oversized t-shirt available in multiple colors.'},
//   {id:23,image:'/cloth/shirt2.png',name:'Furr jacket',off:33,caption:'Bear brown jacket',rating:4.5,cost:145,inStock:"In stock",description:'Warm faux fur jacket perfect for winter with stylish oversized fit.'},
//   {id:24,image:'/cloth/shirt1.png',name:'coat',off:28,caption:'Formal wear coat',rating:4.7,cost:189,inStock:"In stock",description:'Classic wool-blend overcoat with tailored fit and inner lining.'},
//   {id:25,image:'/cloth/wallet.png',name:'wallet',off:15,caption:'Good quality leather wallet',rating:4.4,cost:42,inStock:"In stock",description:'Genuine leather bifold wallet with RFID protection and 8 card slots.'},
//   {id:26,image:'/tech/watch.png',name:'watch',off:30,caption:'Best premium watch',rating:4.9,cost:129,inStock:"In stock",description:'Luxury analog watch with sapphire crystal and genuine leather strap.'},
//   {id:27,image:'/cloth/pant1.png',name:'Pants',off:22,caption:'Less stock left!',rating:4.3,cost:55,inStock:"In stock",description:'Slim-fit cargo pants with stretch fabric and multiple pockets.'},
//   {id:28,image:'/tech/headphone2.png',name:'Headphones',off:27,caption:'Good battery life it has',rating:4.6,cost:79,inStock:"In stock",description:'Foldable wireless headphones with 40-hour battery and fast charging.'},
//   {id:29,image:'/cloth/bag.png',name:'Denim bag',off:35,caption:'Best denim bag to have',rating:4.2,cost:38,inStock:"stock out",description:'Stylish crossbody denim bag with adjustable strap and inner pockets.'},
//   {id:30,image:'/interior/pot.png',name:'Pot',off:19,caption:'Traditional dishes in low cost',rating:4.1,cost:65,inStock:"In stock",description:'Ceramic serving pot set ideal for traditional cooking and presentation.'},
//   {id:31,image:'/tech/thermos.png',name:'Thermos',off:25,caption:'No heat loss',rating:4.5,cost:48,inStock:"In stock",description:'Premium vacuum insulated bottle with leak-proof lid and 24-hour heat retention.'}
// ];


const MainProductSection = ({Products}) => {
  const { id } = useParams();
  const product = Products.find((p) => p.id === Number(id));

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
            <button className="flex items-center justify-center bg-blue-600 text-white px-2 rounded-md font-medium hover:scale-90 cursor-pointer hover:bg-white hover:border-blue-500 hover:text-blue-500 hover:border transition-all duration-300">Add to cart</button>
           <button className="flex items-center justify-center bg-yellow-400/80 text-white py-0.5 md:px-2 rounded-md font-medium hover:scale-90 cursor-pointer hover:bg-orange-400 transition-all duration-300 px-2">Buy now</button>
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
            <button className="flex items-center justify-center bg-blue-600 text-white w-50 py-0.5 md:px-2  rounded-md font-medium hover:scale-90 cursor-pointer hover:bg-white hover:border-blue-500 hover:text-blue-500 hover:border transition-all duration-300">Add to cart</button>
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