// App.js
import React, { lazy, Suspense, useEffect, useState } from 'react';
import Body from './components/Body';
import Header from './components/Header';  
import About from './components/About';
import Cart from './components/cart';
import Error from './components/Error';
// import Contact from './components/contact';
import RestaurantMenu from './components/RestaurantMenu';
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import './App.css';
import Usercontext from './components/Usercontext';
import Appstore from './utils/Appstore';
import {Provider} from "react-redux";

// import Groceries from './components/Groceries';

const Groceries =lazy(()=>import("./components/Groceries"))

const Contact =lazy(()=>import("./components/About"))
function App() {

  const [UserName,setUserName]=useState()

  // authentication
  useEffect(()=>{
const data ={
  name :"sandeep",
}
setUserName(data.name)
  },[])
  return (
    <Provider store={Appstore}>
    <Usercontext.Provider value={{loggedInUser :UserName,setUserName}}>
    <div>
      <Header />
     
      <Outlet/>
   
    </div>
    </Usercontext.Provider>
    </Provider>
  );
}


const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement:<Error/>,
    children:[
 {
  path:'/',
  element:   <Body />
 },
 {
  path: "/about",
  element: <About />,
},
{path:"/cart",
  element:<Suspense fallback={<h2>hey developer it seems components takes time to load</h2>}><Cart/></Suspense>
},
{path:"/groceries",
  element:<Suspense fallback={<h1>Loading .....................</h1>}>
    <Groceries/>
    </Suspense>
},
{
  path:"/restaurants/:resId",
  element:<RestaurantMenu/>
}

    ]
  }
  
]);

export default function AppRouter() {
  return <RouterProvider router={appRouter} />;
}
