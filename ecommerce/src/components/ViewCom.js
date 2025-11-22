import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../Views.css'

const ViewCom = () => {
    const [data,setdata]=useState([])
    const fetchdata=async()=>{
        const res=await axios.get('http://localhost:4000/admin')
        setdata(res.data)
    }
    useEffect(()=>{
        fetchdata()
    },[])

  return (
    <div>
            <table border="3">
        <tr>
            <th>Date</th>
            <th>complaint</th>
            <th>User Name</th>
        </tr>
        {data.map((item,index)=>(
            <tr key={index}>
                <td>{item.date}</td>
                <td>{item.compliant}</td>
                <td>{item.user_id?.name||'unknown user'}</td>
                <td><Link ></Link></td>
            </tr>
        ))}

    </table>
    </div>
  )
}

export default ViewCom