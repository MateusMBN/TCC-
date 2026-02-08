import React from 'react'
import './index.css'
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import { Routes, Route } from 'react-router-dom'
import Orders from './pages/Orders/Orders'
import Add from './pages/Add/Add'
import List from './pages/List/List'




const App = () => {
  return (
    <div>
     
      <Navbar/>
      <hr />
      <div className="app-content">
        <Sidebar/>
        <Routes>
          <Route path="/orders" element={<Orders/>} / >
          <Route path="/add" element={<Add/>} / >
          <Route path="/list" element={<List/>} / >
        </Routes>

      </div>
      
      
    </div>
  )
}

export default App
