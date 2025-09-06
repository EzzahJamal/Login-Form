import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

function Login() {
  
  const [email, setEmail]= useState()
  const [password, setPassword]= useState()
  const navigate = useNavigate()

  const handleSubmit= (e) => {
    e.preventDefault()
    axios.post('http://localhost:3001/login',{email,password})
    .then(result => {

    console.log(result)
    if(result.data === "success"){
    navigate('/home')
    } else {
      alert(result.data);
    }
  })
    .catch(err=> console.log(err))
  }





  return (   
     <div className='d-flex justify-content-center align-items-center bg-secondary vh-100'>
      <div className='bg-white p-3 rounded w-25'>
      <form onSubmit={handleSubmit}>
        <div>
        <h4> Login </h4>
        </div>

      <div className='mb-3'>
        <label htmlFor='email'>Email:</label>
        <input 
        className='form-control rounded-0'
        type='text'
        id='email'
        name='email'
        autoComplete='off'
        placeholder='Enter your Email'
        onChange={(e)=> setEmail(e.target.value)}
        />
      </div>

      <div className='mb-3'>
        <label htmlFor='Password'>Password:</label>
        <input 
        className='form-control rounded-0'
        type='password'
        id='Password'
        name='Password'
        autoComplete='off'
        placeholder='Enter your Password'
        onChange={(e)=> setPassword(e.target.value)}
        />
      </div>
    
      <button type="submit" className="btn btn-success w-100 rounded-0">Login</button>
      </form> 
    
    </div>

    </div>
      
  
  )
}

export default Login
