import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./Cartslice"

const Store = configureStore({
    reducer: {
    cart:cartSlice
    }
})

export default Store;