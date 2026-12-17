import React from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { registerUser } from '../features/authSlice'
import { useNavigate } from 'react-router-dom'

const Register = () => {

        const dp = useDispatch()
         const navigate = useNavigate()
        const user = useSelector((s) => s.auth.user)
    const [formdata,setFormdata] = useState({
        username:"",
        email:"",
        password:""
    })

    const  handleInput = (e) =>{
        const {name,value}= e.target
        setFormdata((prev) => ({...prev,[name] : value}))
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        dp(registerUser(formdata))
        navigate('/login')
    }

  return (
    <form onSubmit={handleSubmit} action="">
        <input onInput={handleInput} name='username' value={formdata.username} type="text" placeholder='Enter username' />
        <input onInput={handleInput} name='email' value={formdata.email} type="email" placeholder='Enter email'/>
        <input onInput={handleInput} name='password' value={formdata.password} type="password" placeholder='Enter password' />

        
        <button type='submit' > Register</button>
    </form>
      
  )
}

export default Register
