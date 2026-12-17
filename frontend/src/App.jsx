import React from 'react'
import Register from './pages/Register'
import { Routes,Route } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'

import Navbar from './components/Navbar'
import ProtectedRoutes from './components/ProtectedRoutes'
import AdminPage from './pages/AdminPage'
import StudentPage from './pages/StudentPage'


const App = () => {
  return (
    <div>
      <Navbar/>

      <Routes>
        <Route path = '/' element={<ProtectedRoutes> <Home/></ProtectedRoutes>}/>
        <Route path = '/register' element={<Register/>}/>
        <Route path = '/login' element={<Login/>}/>
        <Route path = '/admin' element={<AdminPage/>}/>
        <Route path = '/student' element={<StudentPage/>}/>
      </Routes>
      
    </div>
  )
}

export default App
