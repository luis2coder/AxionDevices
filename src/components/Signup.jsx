import React from 'react'
import { Link } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'

const Signup = () => {
  return(
 <div className="form-container">
  <form  className='form-control' action="">
    <header>
      <h1>Signup</h1>
      <input type="text" placeholder='Enter username' />
      <input type="email" placeholder='Enter email' />
      <input type="tel" placeholder='Enter phonenumber' />
      <input type="password" placeholder='Enter password'/>
      <input type="submit" value="Signup" />
    </header>
    <Link to rel="stylesheet" href="/Signin"></Link>
  </form>
 </div>
)
}

export default Signup
