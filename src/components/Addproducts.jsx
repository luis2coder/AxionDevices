import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Addproduct = () => {
  // Declaring State variables
  const[product_name,setProductName]=useState("")
  const[product_description,setProductDescription]=useState("")
  const[product_cost,setProductCost]=useState("")
  const[product_photo,setProductPhoto]=useState("")

  // Status messages
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[success,setSuccess]=useState("")
  // fuction to add product to database
  const handleSubmit= async(e)=>{
    e.preventDefault()
    setLoading("Please wait...")
    try{
      // retrieve product details
      const formData=new FormData();
      formData.append("product_name",product_name)
      formData.append("product_description",product_description)
      formData.append("product_cost",product_cost)
      formData.append("product_photo",product_photo)
      // Adding base url to store data in database
      const response =await axios.post("https://luisoryx.alwaysdata.net/api/add_product",formData)
      setSuccess(response.data.success)
      setLoading("")
    }catch(error){
      setError(error.message)

    }
    setError("")
    setSuccess("")
  }

  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow m-2 p-4'>
        <h1>Add products</h1>
        {/* Binding variables */}
        {loading}
        {error}
        {success}
        <nav>
          <Link to="/" className='btn btn-dark'>Get All Products</Link>
        </nav>
      <form action="" onSubmit={handleSubmit}>
        <input 
        type="text" 
        placeholder='Enter product name' 
        className='form-control' 
        onChange={(e)=>setProductName(e.target.value)}
        required
        /><br />
        <textarea 
        name="" 
        id="" 
        placeholder='Enter product description' 
        className='form-control'
        onChange={(e)=>setProductDescription(e.target.value)}
        required>
        
        </textarea><br/>
        <input 
        
        type="number" 
        placeholder='Enter product cost' 
        className='form-control' 
        onChange={(e)=>setProductCost(e.target.value)}
        required
        /> 
        
        <br />
        <input 
        
        type="file" 
        placeholder='Enter product photo'
         onChange={(e)=>setProductPhoto(e.target.files[0])}
         required
         /><br />
        
        <input 
        type="submit" 
        value="Submit" 
        className='btn btn-primary'
        required
        /><br />
      </form>
      </div>
    </div>
  )
}

export default Addproduct
