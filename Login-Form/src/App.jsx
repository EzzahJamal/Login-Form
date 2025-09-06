import { useState } from 'react'

import './App.css'
import Signup from './Signup'
import Login from './Login'

import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Home from './Home';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path='/' element={<div>Welcome to the Home Page</div>} /> */}
        <Route path='/' element={<Signup />} />; 
        <Route path='/register' element={<Signup />} />
        <Route path='/login' element={<Login />} />
        <Route path='/home' element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
