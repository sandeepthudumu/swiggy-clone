import {configureStore} from "@reduxjs/toolkit";
import cartReducer from "./cartslice";

const Appstore =configureStore({
  reducer:{
Cart: cartReducer,
},
});

export default Appstore;