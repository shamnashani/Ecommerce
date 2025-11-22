import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Compliant = () => {
    const [date,setdate]=useState()
    const [com,setcom]=useState('')
    const nav=useNavigate()
    const lid=sessionStorage.getItem('lid')
    
    const butn=async(e)=>{
        e.preventDefault()
        const res=await axios.post('http://localhost:4000/usrcompost',{date,com,lid})
        nav('/userhome')

    }
  return (
    <div>
        <form onSubmit={butn}>
        Date:<input type="date" onChange={(e)=>setdate(e.target.value)}></input><br></br>
        complaint:<input type="text" onChange={(e)=>setcom(e.target.value)}></input><br></br>
        <input type="submit" value="Send"></input>
    </form>
    </div>
  )
}

export default Compliant