import {  EllipsisVertical, Lock, MessageCircle, TruckElectric } from 'lucide-react'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

const CartProducts = ({Products}) => {
  const navigate= useNavigate()
  
  const {removeFromCart} = useCart()
  const {clearCart} = useCart()
  function handleHome(){
    navigate('/')
  }
    if(Products.length===0){
      return(
        <div className='w-full flex  items-center justify-center flex-col gap-2'>
          <h1 className='text-red-500 font-medium pt-30'>Ooopsss! Your cart is empty</h1>
          <h2>Add some products </h2>
          <h3 className='mb-10 text-white bg-blue-500 p-2 rounded cursor-pointer hover:scale-95' onClick={handleHome}>Go to Store</h3>
        </div>
      )
    }
  return (
   <div className="space-y-2 w-full">

     <div className='bg-white rounded-p-2 flex flex-col justify-center border border-gray-200 '>
        {Products.map((prds,idx)=>{
            return(
                <Link key={idx} to={`/product/${prds.id}`}>
<div className="hover:scale-97 flex flex-row border-gray-200 border border-t-0 border-r-0 border-l-0 p-2 md:p-4 gap-2 w-full" >

  <div className=" border shadow rounded flex p-1 md:p-0 items-center justify-center md:w-1/5 w-1/4">
                <img src={prds.image} alt={prds.name} className='p-1 md:p-0 h-17 w-17 ' />
  </div>
             
  <div className="flex justify-between md:w-4/5 w-3/4">
             <div className="flex p-1 flex-col md:w-4/5 w-full ">          
                   <div className="flex justify-between items-center">
                     <p className='font-medium'>{prds.name}</p>
                     <p className='md:hidden hover:text-blue-600'><EllipsisVertical size={18} /></p>
                   </div>
                    <p className='md:text-sm pr-2 text-[11px]'>{prds.caption.length > 5 ? `${prds.caption.substring(0,25)}...` :`${prds.caption}`}</p>
                    <p className='text-[11px]'>Medium size , Yellow color</p>
                    <p className='text-[11px]'></p>
                    <div className="md:flex items-center  gap-2 mt-1 hidden ">
                        <button className="flex items-center justify-center px-2 bg-white text-red-600 border border-red-600 hover:text-white hover:cursor-pointer hover:bg-red-600 hover:border-white hover:scale-95 text-sm rounded transition-all duration-300" onClick={()=>removeFromCart(prds.id)}>Remove</button>
                         <button className="flex items-center justify-center  px-2 bg-white text-green-600 border border-green-600 hover:text-white hover:cursor-pointer hover:bg-green-600 hover:border-white hover:scale-95 text-sm rounded transition-all duration-300">Save for later</button>                  
                    </div>  
                     <div className="flex justify-between items-center md:hidden ">
                            <button className="flex items-center justify-center text-[11px] md:text-sm border border-gray-300 w-15">
                                <p className='px-2 py-0.5 border-r border-gray-300 w-1/3 flex items-center justify-center'>+</p>
                                <p className='px-2 py-0.5 border-r border-gray-300 w-1/3 flex items-center justify-center'>2</p>
                                <p className='px-2 py-0.5 border-r border-gray-300 w-1/3 flex items-center justify-center'>-</p>
                            </button>
                            <p className='text-[13px] font-medium text-green-500'>{prds.cost}$ USD</p>
                        </div> 
            </div>

             <div className='w-1/8 hidden md:block '>
                    <p className='text-sm text-blue-600 font-medium'>{prds.cost}$ USD</p>
                    <p className='text-[11px]'>Quantity:9</p>
            </div>
  </div>        

</div>
        </Link>
            )
        })}

        <div className="flex  justify-between gap-2 mt-1 p-2">
           <Link to='/'>
            <button className="flex items-center justify-center py-2 px-3 bg-white text-blue-600 border border-blue-600 hover:text-white hover:cursor-pointer hover:bg-blue-600 hover:border-white hover:scale-95 text-sm rounded transition-all duration-300">Back</button>
           </Link>
            <button className="flex items-center justify-center py-2 px-3 bg-blue-600 text-white border border-white hover:text-blue hover:cursor-pointer hover:bg-white hover:border-blue-600 hover:scale-95 text-sm rounded transition-all duration-300 hover:text-blue-600" onClick={clearCart}>Remove all</button>
        </div>  
</div>

 <div className="md:flex justify-between px-3 py-2  text-sm hidden">
     <div className="flex items-center justify-center gap-1">
        <Lock size={15}/>
        <p className='font-medium'>Secure Payments</p>
     </div>
     <div className="flex items-center justify-center gap-1">
        <MessageCircle size={15}/>
        <p className='font-medium'>Customer Support</p>
     </div>
     <div className="flex items-center justify-center gap-1">
        <TruckElectric size={15}/>
        <p className='font-medium'>Free Delivery</p>
     </div>
 </div>

   </div>
   
  )
}

export default CartProducts