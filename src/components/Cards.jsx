import React from 'react'
import '../cards.css'

const Cards = (props) => {
 
  return (
    <>
    <section>
    <div className='card-container'>
    
    <div className='card-body'>
      
      <img src={props.image} alt="" />
      <h3 >{props.title}</h3>
      <p>{props.title}</p>
    </div>
    </div>
    </section>
    </>
  )
}

export default Cards
