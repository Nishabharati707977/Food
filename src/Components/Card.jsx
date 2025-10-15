import React from 'react'
import { useDispatch } from 'react-redux'
import { AddItem } from './Redux/Cartslice'
import { toast } from "react-toastify";
function Card( {image,name,quantity,price,category,id}) {
  let dispatch = useDispatch()
  return (
    <div className='w-[200px] h-[380px] bg-white rounded-lg shadow-lg gap-6 p-2 mt-5 '>
        <div className='w-full h-[60%]  overflow-hidden rounded-lg'>
            <img src={image} alt="" className='object-cover'  />
        </div>
        <div className='text-[16px] text-gray-500 mt-2'>{category}</div>
        <div className='text-lg font-semibold '>{name}</div>
        <div className='flex justify-between mt-2'>
        <div className='text-sm font-medium  items-start'>{quantity}</div>
        <div className='items-end justify-start flex flex-col font-medium'>Rs {price}/-</div>
        </div>
        
      <button className='w-full px-4 py-2 rounded-lg shadow-lg mt-4 text-white text-center font-bold 
      bg-green-400 hover:bg-green-500' onClick={()=>{dispatch(AddItem({id:id, name:name,image:image ,quantity:quantity, category:category,price:price}));
           toast.success("add item")}}>Add to cart</button>
    </div>
  )
}

export default Card