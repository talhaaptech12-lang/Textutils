import logo from './logo.svg';
import './App.css';
 
import Navbar from './components/Navbar';
import About from './components/About';
import React, { useState } from 'react';
import FormText from './components/FormText';
import Alert from './components/Alert';
// import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Link
  
// } from "react-router-dom";

function App() {
  const [Mode, setMode] = useState("light")
  const [alert, setAlert] = useState(null);

  const showAlert=(message, type)=>{
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(()=>{
      setAlert(null)
      
    },1500)

  }
const removeBodyClasses=()=>{
  document.body.classList.remove('bg-success')
  document.body.classList.remove('bg-danger')
  document.body.classList.remove('bg-warning')
  document.body.classList.remove('bg-dark')
  document.body.classList.remove('bg-light')
}
  const togglemode = (cls)=>{
    removeBodyClasses();
    console.log(cls)
    document.body.classList.add('bg-' + cls)
    if(Mode === 'light'){
      setMode ('dark')
      document.body.style.backgroundColor = 'lightblue'
      showAlert(" dark Mode has been enabled", "success " )
    }else{
      setMode ('light')
      document.body.style.backgroundColor = 'white'
      showAlert(" ligth Mode has been enabled", "success " )


    }
  }
  return (
    <>
    <BrowserRouter>
     
<Navbar title="TextUtils" about="About" mode={Mode}  togglemode={togglemode}/>
< Alert alert={alert}/>
{/* <Navbar /> */}
<div className="container my-3" >
   <Routes>
          <Route path="/about" element={ <About mode={Mode}/>} />
          {/* <About mode={Mode}/> */}
          
          
          <Route path="/" element={ <FormText showAlert={showAlert} heading="Enter your Text for Analyzing" mode={Mode}/>} />
           {/* <FormText showAlert={showAlert} heading="Enter your Text for Analyzing" mode={Mode}/> */}


          
          
        
</Routes>
</div>
</BrowserRouter>

 
    </>
  );
}

export default App;
