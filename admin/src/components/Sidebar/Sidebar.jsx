import React from 'react'
import './Sidebar.css'
import { assets } from '../../assets/assets'
import { NavLink } from 'react-router-dom'


const Sidebar = () => {
  return (
    <div className='sidebar'>
        <div className="sidebar-option">
             <NavLink to="/add" className="sidebar-options">
            <img className='icon-add' src={assets.add} alt="" />
            <p>Adicionar Item</p>

        </NavLink>
         <NavLink to="/list" className="sidebar-options">
            <img className='icon' src={assets.order} alt="" />
            <p>Lista de Itens</p>

         </NavLink>
          <NavLink to="/orders" className="sidebar-options">
            <img className='icon' src={assets.order_produto} alt="" />
            <p>Lista de Pedidos</p>

          </NavLink>
        </div>

      </div>
  )
}

export default Sidebar
