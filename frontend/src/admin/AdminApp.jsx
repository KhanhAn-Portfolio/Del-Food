import React from 'react'
import './admin.css'
import AdminNavbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import { Routes, Route, Navigate } from 'react-router-dom'
import Add from './pages/Add/Add'
import List from './pages/List/List'
import Orders from './pages/Orders/Orders'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const AdminApp = () => {
    const url = import.meta.env.VITE_API_URL || 'http://localhost:4000'

    return (
        <div className='admin-root'>
            <ToastContainer />
            <AdminNavbar />
            <hr />
            <div className="app-content">
                <Sidebar />
                <Routes>
                    <Route path='add' element={<Add url={url} />} />
                    <Route path='list' element={<List url={url} />} />
                    <Route path='orders' element={<Orders url={url} />} />
                    <Route path='' element={<Navigate to='add' replace />} />
                </Routes>
            </div>
        </div>
    )
}

export default AdminApp
