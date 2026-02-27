import React, { useContext } from 'react'
import './Navbar.css'
import { assets } from '../../../assets/assets.js'
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { StoreContext } from '../../../context/StoreContext.jsx';

const Navbar = ({ setShowLogin }) => {

    const [menu, setMenu] = React.useState("home");

    const { getTotalCartAmount, token, setToken, logout, userRole } = useContext(StoreContext)

    const navigate = useNavigate();
    const location = useLocation();

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const yOffset = -80; // Navbar height offset
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    }

    const handleMenuClick = (menuName, sectionId) => {
        setMenu(menuName);

        if (location.pathname === '/') {
            // Already on home page, just scroll
            scrollToSection(sectionId);
        } else {
            // Navigate to home first, then scroll
            navigate('/');
            setTimeout(() => {
                scrollToSection(sectionId);
            }, 500);
        }
    }

    return (
        <div className='navbar'>
            <Link to='/'><span className='logo-text'>DelFood</span></Link>
            <ul className='navbar-menu'>
                <Link to='/' onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>trang chủ</Link>
                <Link to='/' onClick={(e) => { e.preventDefault(); handleMenuClick("menu", "explore-menu"); }} className={menu === "menu" ? "active" : ""}>thực đơn</Link>
                <Link to='/about' onClick={() => setMenu("about")} className={menu === "about" ? "active" : ""}>về chúng tôi</Link>
                <Link to='/feedback' onClick={() => setMenu("feedback")} className={menu === "feedback" ? "active" : ""}>góp ý</Link>
                {userRole === 'admin' && <Link to='/admin' onClick={() => setMenu("admin")} className={menu === "admin" ? "active" : ""}>bảng quản trị</Link>}
            </ul>
            <div className="navbar-right">
                <div className="navbar-search-icon">
                    <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
                    <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
                </div>
                {
                    !token ? <button onClick={() => setShowLogin(true)}>đăng nhập</button>
                        : <div className='navbar-profile'>
                            <img src={assets.profile_icon} alt="" />
                            <ul className="navbar-profile-dropdown">
                                <li onClick={() => navigate('/account')}><img src={assets.profile_icon} alt="" />Tài khoản</li>
                                <hr />
                                <li onClick={() => navigate('/myorders')}><img src={assets.bag_icon} alt="" />Đơn hàng</li>
                                <hr />
                                <li onClick={logout}><img src={assets.logout_icon} alt="" />Đăng xuất</li>
                            </ul>
                        </div>
                }
            </div>
        </div>
    )
}

export default Navbar