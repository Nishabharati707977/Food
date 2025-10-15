import React, { useContext, useEffect } from "react";
import { MdOutlineLocalGroceryStore } from "react-icons/md";
import { useState } from "react";
import { IoSearch } from "react-icons/io5";
import { datacontext } from "../Context/UserContext";
import Products from "../../Data";
import { useSelector } from "react-redux";
function Navbar() {
   let{input , setInput, cart , setCart ,showcart , setShowcart} = useContext(datacontext);

    useEffect(() => {
    let newList = Products.filter((item)=>item.name.
    includes(input) ||item.name.toLowerCase().includes(input))
    setCart(newList)
  }, [input]) 
   let items = useSelector(state => state.cart)
  
  return (
    <div className="w-full h-[100px]  p-4 flex justify-between items-center ">
      <div className=" w-[60px] h-[60px] md:w-[100px] shadow-lg rounded-lg p-2 bg-white flex justify-center items-center overflow-hidden">
        <img
          src="https://img.freepik.com/premium-vector/grocery-shopping-business-commerce-logo-design-template_76712-487.jpg?w=2000"
          alt=""
          className="object-cover "
        />
      </div>

       <form
        className="w-[45%] h-[60px] bg-white flex items-center
       px-5 gap-5 rounded-md shadow-md md:w-[70%]"
        onSubmit={()=>e.prevantDefault()}
      >
        <IoSearch className="text-green-500 w-[20px] h-[20px] " />
        <input
          type="text"
          placeholder="Search items ..."
          className="w-[100%] outline-none text-[16px] md:text-[20px]"
          onChange={(e)=>setInput(e.target.value)} value={input}
        />
      </form>
      <div className="relative w-[60px] h-[60px] md:w-[120px] shadow-lg rounded-lg  flex justify-center items-center p-2 bg-green-400 gap-1" 
      onClick={()=>setShowcart(true)}>
        <MdOutlineLocalGroceryStore className="text-center text-white  w-[30px] h-[30px] " />
        
        <p className=" text-[10px] font-bold  text-white md:text-[16px]">My Cart</p>
      </div>
    </div>
  );
}

export default Navbar;
