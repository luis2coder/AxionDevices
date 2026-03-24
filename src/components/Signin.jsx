import axios from 'axios'
import React, { Link,useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Signin.css'

const Signin = () => {
    // Declaring state
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  // Status messages
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[success,setSuccess]=useState("")
  
  // navigation
  const navigate=useNavigate()
  
  // function to Signin 
  const handleSignin=async(e)=>{
    e.preventDefault()
    setLoading("Please wait...")
    try{
      // Retrieving user details
      const formData= new FormData();
      formData.append("email",email)
      formData.append("password",password)
      // Adding base url
      const response=await axios.post("https://luisoryx.alwaysdata.net/api/signin",formData)
      if (response.data.user){
        setSuccess(response.data.message)
        localStorage.setItem("user",JSON.stringify(response.data.user))
        navigate("/")
       
      }
    }catch(error){
       setError(error.message)
    }
  }
  return (
    <div className="Signin-form-container">
         {/* Binding variables */}
        {email} <br />
        {password} <br />
        {loading} <br />
        {error} <br />
        {success} <br />
        <form action=""onSubmit={handleSignin}>
        <input type="email" placeholder='Enter Email'onChange={(e)=>setEmail(e.target.value)} id='email' />
        <input type="password" placeholder='Enter Password'onChange={(e)=>setPassword(e.target.value)} id='password' />
        <input type="submit" value="Signin" />
        <Link to='/Signup'>Don't have an account?Signup</Link>
        </form>
    </div>
  )
}

export default Signin
