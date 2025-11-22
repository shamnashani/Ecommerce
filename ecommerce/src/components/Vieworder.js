import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Vieworder = () => {
    const [data,setdata]=useState([])
    const fetchdata=async()=>{
        const res=await axios.get('http://localhost:4000/orderView')
        setdata(res.data)
    }
    useEffect(()=>{
        fetchdata()
    },[])
  return (
 <div>
        <table border={'2'}>
            <tr>
                <th>Product Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total Price</th>
            </tr>
            {data.map((item,index)=>(
            <tr key={index}>
                <td>{item.product_id.name}</td>
                <td>{item.product_id.price}</td>
                <td>{item.quantity}</td>
                <td>{item.totalprice}</td>
            </tr>
            ))}
        </table>
    </div>
  )
}

export default Vieworder