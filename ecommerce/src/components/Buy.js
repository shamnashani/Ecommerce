import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Buy = () => {
    const [quantity,setqua]=useState('')
    const nav=useNavigate()
    const {id}=useParams()
    const btn=async(e)=>{
        e.preventDefault()
        const res=await axios.post('http://localhost:4000/quantitypost',{id:id,quan:quantity})
         nav('/userhome')
    }
  return (
 <div>
    <form onSubmit={btn}>
    <h3>Buy Product</h3>
    <input type="number" placeholder="Enter quantity" value={quantity} onChange={(e) => setqua(e.target.value)}/>
    <input type='submit' value='Buy Now'></input>
    </form>
    </div>
  )
}

export default Buy