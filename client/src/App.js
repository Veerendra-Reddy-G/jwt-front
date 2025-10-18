 import React,{useState,createContext} from 'react'
 import{BrowserRouter,Routes,Route} from "react-router-dom"
 import Nav from "./Nav";
 import Login from "./Login";
 import Register from "./Register"
 import Myprofile from "./Myprofile"
 import './App.css';

 export const store=createContext();

 const App = () => {

  const[token, setToken]=useState(null);
  

   return (
     <div>
       <store.Provider value={[token, setToken]}>
       <BrowserRouter>
       <Nav />
       <Routes>
       <Route path="/register" Component={Register}></Route>
       <Route path="/login" Component={Login}></Route>
       <Route path="/myprofile" Component={Myprofile}></Route>
       </Routes>
       </BrowserRouter>
       </store.Provider>
     </div>
   )
 }
 
 export default App
 