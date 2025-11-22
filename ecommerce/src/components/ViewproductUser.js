import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const ViewproductUser = () => {
    const [data,setdata]=useState([])
    const fetchdata=async()=>{
        const res=await axios.get('http://localhost:4000/uprodectview')
        setdata(res.data)
    }
    useEffect(()=>{
        fetchdata()

    },[])

  return (
    <div>
            <table border={'2'}>
            <tr>
                <th>Seller Name</th>
                <th>Product Name</th>
                <th>Price</th>
                <th>Photo</th>
                <th>Category</th>
                <th>Description</th>
            </tr>
            {data.map((item,index)=>(
            <tr key={index}>
                <td>{item.seller_id?.name || 'Unknown Seller'}</td>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td><img src={'http://localhost:4000/'+item.photo} style={{height:'30px', width:'30px'}}></img></td>
                <td>{item.category}</td>
                <td>{item.description}</td>
                <td><Link to={`/buy/${item._id}`}>Buy</Link></td>
            </tr>
            ))}
        </table>
    </div>
  )
}

export default ViewproductUser