import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './Login'
import Profile from './Profile'
import ProtectedRoute from './ProtectedRoute'
import './style.css'

const App = () => {
  const [isAuth, setIsAuth] = useState(localStorage.getItem("isAuth") === "true");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login setIsAuth={setIsAuth} />} />
        <Route path="/profile" element={<ProtectedRoute isAuth ={isAuth}>  <Profile   setIsAuth={setIsAuth}/>
        </ProtectedRoute>} 
        />
       
      </Routes>
    </BrowserRouter>
  )
}

export default App
