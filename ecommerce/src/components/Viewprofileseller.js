import axios from 'axios'
import React, { useEffect, useState } from 'react'



const Viewprofileseller = () => {
    const [name,setname]=useState('')
    const [age,setage]=useState('')
    const [email,setemail]=useState('')
    const [pass,setpass]=useState('')
    const [photo,setphoto]=useState()
    const cid=sessionStorage.getItem('cid')

    const fetchdata=async()=>{
        const res=await axios.get('http://localhost:4000/seller/vsellerprofile',{params:{cid}})
        console.log(res)
        setname(res.data.name)
        setage(res.data.age)
        setemail(res.data.email)
        setpass(res.data.password)
        setphoto(res.data.photo)

    }
    useEffect(()=>{
        fetchdata()
    },[])
  return (
    <div>
        <table border='3'>
            <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Email</th>
                <th>Password</th>
                <th>Photo</th>
            </tr>
                <tr>
                    <td>{name}</td>
                    <td>{age}</td>
                    <td>{email}</td>
                    <td>{pass}</td>
                    <td><img src={'http://localhost:4000/'+photo} style={{width:'30px', height:'30px'}}></img></td>
                </tr>

        </table>
    </div>
  )

}

export default Viewprofileseller