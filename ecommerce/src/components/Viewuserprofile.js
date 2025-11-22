import axios from 'axios'
import React, { useEffect, useState } from 'react'
import '../Views.css'

const Viewuserprofile = () => {
    const [name,setname]=useState('')
    const [age,setage]=useState('')
    const [email,setemail]=useState('')
    const [pass,setpass]=useState('')
    const lid=sessionStorage.getItem('lid')

    const fetchdata=async()=>{
        const res=await axios.get('http://localhost:4000/vuserprofile',{params:{lid}})
        console.log(res)
        setname(res.data.name)
        setage(res.data.age)
        setemail(res.data.email)
        setpass(res.data.password)

    }
    useEffect(()=>{
        fetchdata()
    },[])
  return (
    <div> 
         <style>
            {`
            body {
                margin: 0;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #fbc2eb, #a6c1ee);
                min-height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            .profile-card {
                background: white;
                border-radius: 25px;
                padding: 40px 30px;
                max-width: 400px;
                width: 100%;
                box-shadow: 0 15px 40px rgba(0,0,0,0.2);
                text-align: left;
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
            .profile-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 25px 50px rgba(0,0,0,0.3);
            }
            .profile-card h2 {
                text-align: center;
                color: #ff6f61;
                margin-bottom: 30px;
                font-size: 2rem;
            }
            .profile-field {
                display: flex;
                justify-content: space-between;
                padding: 12px 0;
                border-bottom: 1px solid #eee;
            }
            .profile-field:last-child {
                border-bottom: none;
            }
            .label {
                font-weight: bold;
                color: #555;
            }
            .value {
                color: #333;
                font-weight: 500;
            }
            @media (max-width: 500px) {
                .profile-card {
                    padding: 30px 20px;
                }
                .profile-card h2 {
                    font-size: 1.8rem;
                }
            }
            `}
        </style>

        <div className="profile-card">
            <h2>My Profile</h2>
            <div className="profile-field">
                <span className="label">Name:</span> <span className="value">{name}</span>
            </div>
            <div className="profile-field">
                <span className="label">Age:</span> <span className="value">{age}</span>
            </div>
            <div className="profile-field">
                <span className="label">Email:</span> <span className="value">{email}</span>
            </div>
            <div className="profile-field">
                <span className="label">Password:</span> <span className="value">{pass}</span>
            </div>
        </div>
    </div>
  )
}

export default Viewuserprofile