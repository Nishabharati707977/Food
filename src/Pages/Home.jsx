import React from "react";
import Navbar from "../Components/Navbar";
import CategoryItems from "../Components/Category";
import Card from "../Components/Card";
import Products from "../../Data";
import { useState } from "react";
import { useContext } from "react";
import { datacontext } from "../Context/UserContext";
import Card2 from "../Components/Card2";
import { RxCross2 } from "react-icons/rx";
import { useSelector } from "react-redux";
function Home() {
  let { cart, setCart, showcart, setShowcart , input } = useContext(datacontext);
  function filter(category) {
    if (category === "All") {
      setCart(Products);
    } else {
      let newList = Products.filter((item) => item.category === category);
      setCart(newList);
    }
  }
  let items = useSelector(state => state.cart)
  let subtotal = items.reduce(
    (total, item) => total + item.price,
    0
  );
  let Deliveryfee = 25;
  let taxes  = (subtotal*0.5)/100
  let total = Math.floor(subtotal+Deliveryfee+taxes)
  
  return (
    <div className="w-full h-full bg-slate-200 min-h-screen">
      <Navbar />
      {!input ?<div className="w-full flex flex-wrap justify-center items-center gap-6">
        {CategoryItems.map((item) => {
          return (
            <div
              className="w-[140px] h-[150px] bg-white flex flex-col items-start gap-5 p-5 
                text-20px font-semibold text-gray-600 rounded-lg 
                shadow-xl hover:bg-green-200 cursor-pointer transition-all duration-200"
              onClick={() => filter(item.name)}
            >
              {item.image}
              {item.name}
            </div>
          );
        })}
      </div>: null}
      
      {cart.length >0?<div className="flex justify-center items-center gap-3 pt-3 pb-3 flex-wrap ">
        {cart.map((item) => {
          return (
            <Card
              id = {item.id}
              name={item.name}
              image={item.image}
              quantity={item.quantity}
              price={item.price}
              category={item.category}
            />
          );
        })}
      </div>:<div className="text-green-500 text-[20px] flex justify-center items-center font-bold">No found</div>}
      <div
        className={`w-[40vw] h-[100%] fixed right-0 top-0  transition-all flex flex-col p-3
             bg-white shadow-lg duration-500 overflow-auto ${showcart?"translate-x-0":"translate-x-full"}`}
      >
        <header className="w-full flex justify-between items-center">
            <span className="text-[18px] font-bold text-green-400 ">Order items</span>
            <RxCross2 className="w-[30px] h-[30px] font-bold text-green-400 text-[18px]
             hover:text-gray-500 cursor-pointer" onClick={()=>setShowcart(false)} />
        </header>
        <div className="w-full flex flex-col gap-5 mt-8">
          {
            items.map((item)=>{
              return(
                <Card2 name = {item.name}
                id = {item.id}
                price = {item.price}
                quantity={item.quantity} 
                category = {item.category}/>
              )
            })
          }
        </div>
        
       <div
              className="w-full border-t-2 border-b-2 border-gray-400 mt-7 flex
        flex-col gap-2 p-8"
            >
        <div className="flex justify-between  mt-2 items-center ">
          <span className="text-[16px] font-bold ">Subtotal</span>
           <span className="text-green-500">Rs {subtotal}/-</span>
        </div>
         <div className="flex justify-between  mt-2 items-center ">
          <span className="text-[16px] font-bold ">DeliveryFee</span>
           <span className="text-green-500">Rs {Deliveryfee}/-</span>
        </div>
         <div className="flex justify-between  mt-2 items-center ">
          <span className="text-[16px] font-bold ">Taxes</span>
           <span className="text-green-500">Rs {taxes}/-</span>
        </div>

        
        </div>

        <div className="flex justify-between items-center ">
          <span className="text-[16px] font-bold ">Total</span>
           <span className="text-green-500">Rs {total}/-</span>
        </div>
         <button className="w-full px-4 py-2 rounded-lg shadow-lg mt-4 text-white text-center font-bold 
      bg-green-400 hover:bg-green-500">Place Order</button>
      </div>
     
    </div>
  );
}

export default Home;
