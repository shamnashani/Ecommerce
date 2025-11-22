import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../Signup.css'


const Adduser = () => {
    const [name,setname]=useState('')
    const [age,setage]=useState('')
    const [email,setemail]=useState('')
    const [pass,setpass]=useState('')

    const nav=useNavigate()

    const btn=async(e)=>{
        e.preventDefault()
        const res=await axios.post('http://localhost:4000/add',{name,age,email,pass})
        nav('/')

    }
  return (
    <div className='card'>
        <form onSubmit={btn}>
        Name:<input  type="text"  onChange={(e)=>setname(e.target.value)} ></input><br></br><br></br>
        Age:<input type="number"  onChange={(e)=>setage(e.target.value)}></input><br></br><br></br>
        Email:<input type="email"  onChange={(e)=>setemail(e.target.value)}></input><br></br><br></br>
        Password:<input type="password" onChange={(e)=>setpass(e.target.value)}></input><br></br><br></br>
        <input type="submit" value="sign Up"></input>

    </form>
    </div>
  )
}

export default Adduser