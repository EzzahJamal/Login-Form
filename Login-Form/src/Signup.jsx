import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

function Signup() {
  const [name, setName]= useState()
  const [email, setEmail]= useState()
  const [password, setPassword]= useState()
  const navigate = useNavigate()

  const handleSubmit= (e) => {
    e.preventDefault()
    axios.post('http://localhost:3001/register',{name,email,password})
    .then(result => console.log(result))
    navigate('/login')
    .catch(err=> console.log(err))
  }





  return (   
     <div className='d-flex justify-content-center align-items-center bg-secondary vh-100'>
      <div className='bg-white p-3 rounded w-25'>
      <form onSubmit={handleSubmit}>
        <div>
        <h4> Signup form </h4>
        </div>

      <div className='mb-3 '>
        <label htmlFor='name'>Name:</label>
        <input 
        className='form-control rounded-0'
        type='text'
        id='name'
        name='name'
        autoComplete='off'
        placeholder='Enter your Name'
        onChange={(e)=> setName(e.target.value)}
        />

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
    
      <button type="submit" className="btn btn-success w-100 rounded-0">Signup</button>
      </form>
      
      <p> Already have an account ?</p>
      <Link to='/login' className='btn btn-secondary border w-100 rounded-0 '>Login</Link>
    
    </div>

    
    </div>
      
  
  )
}

export default Signup
