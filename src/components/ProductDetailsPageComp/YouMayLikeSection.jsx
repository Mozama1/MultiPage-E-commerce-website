import React from 'react'
import { Link, useParams } from 'react-router-dom'

const YouMayLikeSection = ({Products}) => {
    // const {id} = useParams()
    // const product = Products.find((p)=>p.id === Number(id))
     Products = Products.slice(3-10)
  return (
    <div className='hidden w-1/4 border border-gray-200 rounded py-2 px-3 bg-white text-sm lg:flex gap-2 flex-col '>

        <b className='font-semibold '>You may like</b>

        
            {Products.map((prd,idx)=>{
                return(
                    <Link key={idx}  to={`/product/${prd.id}`}>
                        <div className="cursor-pointer flex items-center  gap-2 flex-row hover:scale-95">
                <div className="flex h-13 w-13 border border-gray-300 rounded items-center justify-center">
                    <img src={prd.image} alt="" className='p-2' />
                </div>
                <div>
                    <p className='font-medium text-sm'>{prd.name}</p>
                    <p className='text-red-600 text-sm'>{prd.cost}$ USD</p>
                </div>
                    </div>
                    </Link>
                    
                )
            })}
    </div>
  )
}

export default YouMayLikeSection