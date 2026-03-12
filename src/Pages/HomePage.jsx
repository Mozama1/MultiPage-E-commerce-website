import React from 'react'
import RecommendSection from '../components/HomePageComp/RecommendSection'
import Header from '../components/Header/Header'
import Footer from '../components/Footer'
import  HeroSection from '../components/HomePageComp/HeroSection'
import DealsSection from '../components/HomePageComp/DealsSection'
import Block1Section from '../components/HomePageComp/Block1Section'
import Block2Section from '../components/HomePageComp/Block2Section'
import FromSection from '../components/HomePageComp/FromSection'
import ServiceSection from '../components/HomePageComp/ServiceSection'
import SuppliersSection from '../components/HomePageComp/SuppliersSection'
import SubscribeSection from '../components/HomePageComp/SubscribeSection'
// const Products = [
//   {id:1,image:'/tech/watch.png',name:'watch',off:15,caption:'The trendy stainless watch',rating:4.8,cost:45,inStock:true,description:'Elegant stainless steel watch with minimalist design and long battery life.'},
//   {id:2,image:'/tech/laptop.png',name:'Laptop',off:12,caption:'The fast working laptop',rating:4.6,cost:780,inStock:true,description:'Powerful 16GB RAM laptop perfect for multitasking and light gaming.'},
//   {id:3,image:'/tech/camera.png',name:'Camera',off:20,caption:'Beautiful black camera',rating:4.9,cost:320,inStock:false,description:'Mirrorless camera with 4K video and excellent low-light performance.'},
//   {id:4,image:'/tech/headphone2.png',name:'Headphone',off:18,caption:'Viral matte headphones',rating:4.7,cost:68,inStock:true,description:'Over-ear wireless headphones with deep bass and 30-hour playtime.'},
//   {id:5,image:'/tech/phone.png',name:'Mobile',off:25,caption:'Best trend thing',rating:4.5,cost:299,inStock:true,description:'Slim smartphone with AMOLED display and fast charging support.'},
//   {id:6,image:'/interior/sofa.png',name:'sofa',off:22,caption:'Cozy & Comfy vibes',rating:4.4,cost:420,inStock:true,description:'Modern 3-seater sofa with soft fabric and sturdy wooden frame.'},
//   {id:7,image:'/interior/lamp.png',name:'lamp',off:10,caption:'Wood made lamp',rating:4.2,cost:38,inStock:true,description:'Handcrafted wooden table lamp with warm ambient lighting.'},
//   {id:8,image:'/interior/mug.png',name:'Kitchen dishes',off:8,caption:'Dish you must have in kitchen',rating:4.1,cost:24,inStock:true,description:'Set of 6 ceramic mugs with modern matte finish and comfortable grip.'},
//   {id:9,image:'/interior/pot.png',name:'Pot',off:30,caption:'Sand natural pot',rating:4.3,cost:19,inStock:true,description:'Handmade terracotta pot ideal for indoor plants or kitchen storage.'},
//   {id:10,image:'/interior/juicer.png',name:'Kitchen juicer',off:17,caption:'Power up your kitchen',rating:4.6,cost:85,inStock:false,description:'Powerful citrus juicer with pulp control and easy-clean design.'},
//   {id:11,image:'/interior/mixer.png',name:'Mixer',off:14,caption:'Fastest and cheapest',rating:4.5,cost:110,inStock:true,description:'700W mixer grinder with 3 stainless steel jars for daily use.'},
//   {id:12,image:'/interior/chair.png',name:'Home Appliance',off:19,caption:'you must get this',rating:4.0,cost:145,inStock:true,description:'Ergonomic office chair with breathable mesh back and adjustable height.'},
//   {id:13,image:'/interior/lamp.png',name:'Decor',off:35,caption:'make environment fresh',rating:4.7,cost:29,inStock:true,description:'Modern LED floor lamp with touch dimmer and adjustable brightness.'},
//   {id:14,image:'/tech/watch.png',name:'Smart Watch',off:28,caption:'Best Quality watch ever',rating:4.8,cost:89,inStock:true,description:'Smartwatch with heart rate monitor, sleep tracking and IP68 waterproof.'},
//   {id:15,image:'/tech/camera.png',name:'Camera',off:32,caption:'Good time can be captured!',rating:4.9,cost:450,inStock:true,description:'Compact vlogging camera with flip screen and 4K recording.'},
//   {id:16,image:'/tech/headphone2.png',name:'Headphones',off:26,caption:'Dont miss it out',rating:4.6,cost:59,inStock:false,description:'Noise-cancelling wireless earbuds with 28 hours total playtime.'},
//   {id:17,image:'/tech/thermos.png',name:'Thermos',off:20,caption:'Now you cant drink cold tea',rating:4.4,cost:34,inStock:true,description:'500ml stainless steel thermos keeps drinks hot/cold for 12+ hours.'},
//   {id:18,image:'/tech/headphone1.png',name:'Gaming Headphones',off:23,caption:'do win the game',rating:4.7,cost:92,inStock:true,description:'RGB gaming headset with 7.1 surround sound and noise-canceling mic.'},
//   {id:19,image:'/tech/laptop.png',name:'Laptop',off:15,caption:'long time running',rating:4.5,cost:920,inStock:true,description:'15.6" gaming laptop with RTX graphics and high refresh rate display.'},
//   {id:20,image:'/tech/phone2.png',name:'Tablet',off:18,caption:'get a bigger screen',rating:4.6,cost:280,inStock:true,description:'10.5-inch tablet with stylus support and long battery life.'},
//   {id:21,image:'/tech/phone.png',name:'iphone 11',off:24,caption:'You skip ! you regret!',rating:4.8,cost:499,inStock:false,description:'Refurbished iPhone 11 with dual camera and powerful A13 chip.'},
//   {id:22,image:'/cloth/shirt3.png',name:'T-shirts',off:40,caption:'Restocked the most demanded article',rating:4.3,cost:22,inStock:true,description:'Premium cotton oversized t-shirt available in multiple colors.'},
//   {id:23,image:'/cloth/shirt2.png',name:'Furr jacket',off:33,caption:'Bear brown jacket',rating:4.5,cost:145,inStock:true,description:'Warm faux fur jacket perfect for winter with stylish oversized fit.'},
//   {id:24,image:'/cloth/shirt1.png',name:'coat',off:28,caption:'Formal wear coat',rating:4.7,cost:189,inStock:true,description:'Classic wool-blend overcoat with tailored fit and inner lining.'},
//   {id:25,image:'/cloth/wallet.png',name:'wallet',off:15,caption:'Good quality leather wallet',rating:4.4,cost:42,inStock:true,description:'Genuine leather bifold wallet with RFID protection and 8 card slots.'},
//   {id:26,image:'/tech/watch.png',name:'watch',off:30,caption:'Best premium watch',rating:4.9,cost:129,inStock:true,description:'Luxury analog watch with sapphire crystal and genuine leather strap.'},
//   {id:27,image:'/cloth/pant1.png',name:'Pants',off:22,caption:'Less stock left!',rating:4.3,cost:55,inStock:true,description:'Slim-fit cargo pants with stretch fabric and multiple pockets.'},
//   {id:28,image:'/tech/headphone2.png',name:'Headphones',off:27,caption:'Good battery life it has',rating:4.6,cost:79,inStock:true,description:'Foldable wireless headphones with 40-hour battery and fast charging.'},
//   {id:29,image:'/cloth/bag.png',name:'Denim bag',off:35,caption:'Best denim bag to have',rating:4.2,cost:38,inStock:false,description:'Stylish crossbody denim bag with adjustable strap and inner pockets.'},
//   {id:30,image:'/interior/pot.png',name:'Pot',off:19,caption:'Traditional dishes in low cost',rating:4.1,cost:65,inStock:true,description:'Ceramic serving pot set ideal for traditional cooking and presentation.'},
//   {id:31,image:'/tech/thermos.png',name:'Thermos',off:25,caption:'No heat loss',rating:4.5,cost:48,inStock:true,description:'Premium vacuum insulated bottle with leak-proof lid and 24-hour heat retention.'}
// ];
const HomePage = ({Products}) => {
  return (
   <div>
     <div  className='flex flex-col overflow-x-hidden md:px-5 lg:px-20 bg-gray-100 mt-28'>
        {/* <Header/> */}
       
        <div id="hero">
          <HeroSection Products={Products} className=''/>
        </div>
        <div id="offer">
          <DealsSection Products={Products}/>
        </div>
        
        <Block1Section  Products={Products}/>
        <Block2Section  Products={Products}/>
        <FromSection/>
        <ServiceSection/>
        <div id="recommended" className="scroll-mt-28 md:scroll-mt-32 lg:scroll-mt-40 ">
        <RecommendSection Products={Products}/>
        </div>
        <SuppliersSection/>
      
        {/* <Footer/> */}
       
    </div>
      <SubscribeSection/>
   </div>
  )
}

export default HomePage