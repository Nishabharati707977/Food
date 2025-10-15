import React from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import { RemoveItem } from './Redux/Cartslice';
import { useDispatch } from 'react-redux';
function Card2({image, name,price,quantity,id,category}) {
  let dispatch = useDispatch()
  return (
    <div className="w-full h-[140px] mt-5 p-2  bg-white justify-between flex shadow-lg">
         <div className="w-[80%] h-full   flex gap-4">
           <div className="w-[50%] h-full overflow-hidden ">
             <img src={image} alt="" className="object-cover" />
           </div>
           <div className="w-[40%] h-full flex flex-col gap-1">
            <div className="text-sm text-green-400 font-medium">{category}</div>
             <div className="text-lg text-green-400 font-semibold">{name}</div>
             <div className="text-lg text-green-400 font-semibold">{quantity}</div>
             </div>
         </div>
         <div className="flex  flex-col justify-center items-end  gap-6">
           <span className=" font-semibold text-lg text-green-400">
             Rs {price}/-
           </span>
           <RiDeleteBin6Line
             className="text-red-500 text-lg hover:text-gray-500 cursor-pointer"
             onClick={()=>dispatch(RemoveItem(id))}
           />
         </div>
       </div>
  )
}

export default Card2