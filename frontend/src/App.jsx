import React from 'react'
import { Route, Routes, useLocation, Navigate, Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './styles/admin.css'

// User layout components
import Navbar from './components/user/Navbar/Navbar'
import Footer from './components/user/Footer/Footer'
import LoginPopup from './components/user/LoginPopup/LoginPopup'

// User pages
import Home from './pages/user/Home/Home'
import Cart from './pages/user/Cart/Cart'
import PlaceOrder from './pages/user/PlaceOrder/PlaceOrder'
import Verify from './pages/user/Verify/Verify'
import MyOrders from './pages/user/MyOrders/MyOrders'
import AboutUs from './pages/user/AboutUs/AboutUs'
import Feedback from './pages/user/Feedback/Feedback'
import Account from './pages/user/Account/Account'

// Admin layout components
import AdminNavbar from './components/admin/Navbar/Navbar'
import Sidebar from './components/admin/Sidebar/Sidebar'

// Admin pages
import Add from './pages/admin/Add/Add'
import List from './pages/admin/List/List'
import Orders from './pages/admin/Orders/Orders'
import Users from './pages/admin/Users/Users'

// Shared components
import ProtectedRoute from './components/shared/ProtectedRoute'

const AdminLayout = () => {
  const url = import.meta.env.VITE_API_URL || 'http://localhost:4000'

  return (
    <div className='admin-root'>
      <AdminNavbar />
      <hr />
      <div className="app-content">
        <Sidebar />
        <Routes>
          <Route path='add' element={<Add url={url} />} />
          <Route path='list' element={<List url={url} />} />
          <Route path='orders' element={<Orders url={url} />} />
          <Route path='users' element={<Users url={url} />} />
          <Route path='' element={<Navigate to='add' replace />} />
        </Routes>
      </div>
    </div>
  )
}

const CustomerLayout = ({ showLogin, setShowLogin }) => (
  <>
    {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
    <div className='app'>
      <Navbar setShowLogin={setShowLogin} />
      <Outlet />
    </div>
    <Footer />
  </>
)

const App = () => {
  const [showLogin, setShowLogin] = React.useState(false)

  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path='/admin/*' element={<ProtectedRoute requiredRole="admin"><AdminLayout /></ProtectedRoute>} />
        <Route element={<CustomerLayout showLogin={showLogin} setShowLogin={setShowLogin} />}>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path='/order' element={<ProtectedRoute><PlaceOrder /></ProtectedRoute>} />
          <Route path='/verify' element={<ProtectedRoute><Verify /></ProtectedRoute>} />
          <Route path='/myorders' element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />
          <Route path='/about' element={<AboutUs />} />
          <Route path='/feedback' element={<Feedback />} />
          <Route path='/account' element={<ProtectedRoute><Account /></ProtectedRoute>} />
        </Route>
      </Routes>
    </>
  )
}

export default App
