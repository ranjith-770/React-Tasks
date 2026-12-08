import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import Products from './Products'
import Contact from './Contact'
import ProductDetails from './ProductDetails'
import Navbar from './Navbar'
import NotFound from './NotFound'
import './style.css'

const App = () => {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path='/'  element={<Home />} /> 
        <Route path='/products'  element={<Products />} /> 
        <Route path='/products/:id'  element={<ProductDetails />} /> 
        <Route path='/contact'  element={<Contact />} /> 
        <Route path='*' element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
