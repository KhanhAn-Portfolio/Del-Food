import React from 'react'
import './Sidebar.css'
import { assets } from '../../../assets/admin/assets'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='admin-sidebar'>
      <div className="admin-sidebar-options">
        <NavLink to='/' className="admin-sidebar-option">
          <img src={assets.order_icon} alt="" />
          <p>Quay lại Trang chủ</p>
        </NavLink>
        <NavLink to='/admin/add' className="admin-sidebar-option">
          <img src={assets.add_icon} alt="" />
          <p>Thêm món ăn</p>
        </NavLink>
        <NavLink to='/admin/list' className="admin-sidebar-option">
          <img src={assets.order_icon} alt="" />
          <p>Danh sách món ăn</p>
        </NavLink>
        <NavLink to='/admin/orders' className="admin-sidebar-option">
          <img src={assets.order_icon} alt="" />
          <p>Đơn đặt hàng</p>
        </NavLink>
        <NavLink to='/admin/users' className="admin-sidebar-option">
          <img src={assets.add_icon} alt="" />
          <p>Người dùng</p>
        </NavLink>
      </div>
    </div>
  )
}

export default Sidebar
