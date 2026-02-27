import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'

const AdminNavbar = () => {
  return (
    <div className='admin-navbar'>
      <img className='admin-logo' src={assets.logo} alt="" />
      <img className='admin-profile' src={assets.profile_image} alt="" />
    </div>
  )
}

export default AdminNavbar
