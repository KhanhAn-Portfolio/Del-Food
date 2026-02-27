import React from 'react'
import './Navbar.css'
import { assets } from '../../../assets/admin/assets'

const AdminNavbar = () => {
  return (
    <div className='admin-navbar'>
      <span className='admin-logo-text'>Quản trị</span>
      <img className='admin-profile' src={assets.profile_image} alt="" />
    </div>
  )
}

export default AdminNavbar
