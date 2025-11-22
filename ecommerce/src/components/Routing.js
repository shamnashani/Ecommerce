import React from 'react'
import {BrowserRouter, Route, Routes}from'react-router-dom'
import Addceller from './Addceller'
import Adduser from './Adduser'
import Login from './Login'
import Userhome from './Userhome'
import Cellerhome from './Sellerhome'
import Viewuserprofile from './Viewuserprofile'
import Viewprofileseller from './Viewprofileseller'
import Addproduct from './Addproduct'
import Viewproduct from './Viewproduct'
import ViewproductUser from './ViewproductUser'
import Buy from './Buy'
import Vieworder from './Vieworder'
import Compliant from './Compliant'
import ViewCom from './ViewCom'

const Routing = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
        <Route path='/c' element={<Addceller></Addceller>}></Route>
        <Route path='/u' element={<Adduser></Adduser>}></Route>
        <Route path='/' element={<Login></Login>}></Route>
        <Route path='/userhome' element={<Userhome></Userhome>}></Route>
        <Route path='/sellerhome' element={<Cellerhome></Cellerhome>}></Route>
        <Route path='/viewprofileuser' element={<Viewuserprofile></Viewuserprofile>}></Route>
        <Route path='/viewseller' element={<Viewprofileseller></Viewprofileseller>}></Route>
        <Route path='/addproduct' element={<Addproduct></Addproduct>}></Route>
        <Route path='/viewproduct' element={<Viewproduct></Viewproduct>}></Route>
        <Route path='/viewusrpdct' element={<ViewproductUser></ViewproductUser>}></Route>
        <Route path='/buy/:id' element={<Buy></Buy>}></Route>
        <Route path='/vorder' element={<Vieworder></Vieworder>}></Route>
        <Route path='/comsnd' element={<Compliant></Compliant>}></Route>
        <Route path='/viwcom' element={<ViewCom></ViewCom>}></Route>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default Routing