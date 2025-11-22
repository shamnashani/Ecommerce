import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = () => {
  const [email, setemail] = useState('')
  const [pass, setpass] = useState('')

  const nav = useNavigate()
  const btn = async (e) => {
    e.preventDefault()
    const res = await axios.post("http://localhost:4000/lpost", { email, pass });
    if (res.data.status === 'user') {
      sessionStorage.setItem('lid', res.data.lid)
      nav('/userhome')
    } else if (res.data.status === 'seller'){
      sessionStorage.setItem('cid', res.data.cid)
      nav('/sellerhome')
    } else {
      alert("Invalid credentials")
    }
  }

  return (
    <>
      <style>
        {`
          body {
            margin: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #89f7fe, #66a6ff);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .login-card {
            background: white;
            border-radius: 25px;
            padding: 50px 30px;
            max-width: 400px;
            width: 100%;
            box-shadow: 0 15px 40px rgba(0,0,0,0.2);
            text-align: center;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .login-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 25px 50px rgba(0,0,0,0.3);
          }

          .login-card h2 {
            color: #333;
            margin-bottom: 30px;
            font-size: 2rem;
          }

          .input1 {
            width: 80%;
            padding: 12px;
            margin: 10px 0;
            border-radius: 12px;
            border: 1px solid #ccc;
            font-size: 1rem;
          }

          .input1:focus {
            outline: none;
            border-color: #007bff;
            box-shadow: 0 0 5px rgba(0,123,255,0.5);
          }

          .button {
            width: 85%;
            padding: 15px;
            border-radius: 15px;
            border: none;
            background: #007bff;
            color: white;
            font-weight: bold;
            font-size: 1.1rem;
            cursor: pointer;
            transition: background 0.3s ease, transform 0.2s ease;
          }

          .button:hover {
            background: #0056b3;
            transform: scale(1.05);
          }

          a {
            display: block;
            margin-top: 10px;
            color: #007bff;
            text-decoration: none;
            transition: color 0.3s ease;
          }

          a:hover {
            color: #0056b3;
          }

          @media (max-width: 500px) {
            .login-card {
              padding: 40px 20px;
            }
            .input1 {
              width: 90%;
            }
            .button {
              width: 90%;
            }
          }
        `}
      </style>

      <div className='login-card'>
        <form onSubmit={btn}>
          <center>
            <h2>Login</h2>
            <input type="email" onChange={(e) => setemail(e.target.value)} className='input1' placeholder='Username' /><br />
            <input type="password" onChange={(e) => setpass(e.target.value)} className='input1' placeholder='Password' /><br /><br />
            <input type="submit" value="Login" className='button' /><br />
            <Link to={'/c'}>Seller Sign Up</Link>
            <Link to={'/u'}>User Sign Up</Link>
          </center>
        </form>
      </div>
    </>
  )
}

export default Login
