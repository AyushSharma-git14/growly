import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './compo/Home';
import Header from './compo/Header';
import Contact from './compo/Contact';

function App() {
  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/home' element={<Home/>}></Route>
      <Route path='/contact' element={<Contact/>}></Route>

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
