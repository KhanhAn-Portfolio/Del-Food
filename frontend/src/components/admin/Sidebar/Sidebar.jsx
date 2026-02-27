import React from 'react'
import './Sidebar.css'
import { assets } from '../../../assets/admin/assets'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='admin-sidebar'>
      <div className="admin-sidebar-options">
        <NavLink to='/admin/add' className="admin-sidebar-option">
          <img src={assets.add_icon} alt="" />
          <p>Add Items</p>
        </NavLink>
        <NavLink to='/admin/list' className="admin-sidebar-option">
          <img src={assets.order_icon} alt="" />
          <p>List Items</p>
        </NavLink>
        <NavLink to='/admin/orders' className="admin-sidebar-option">
          <img src={assets.order_icon} alt="" />
          <p>Order</p>
        </NavLink>
      </div>
    </div>
  )
}

export default Sidebar
