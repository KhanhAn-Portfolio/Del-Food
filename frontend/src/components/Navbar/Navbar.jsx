import React, { useContext } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets.js'
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext.jsx';

const Navbar = ({ setShowLogin }) => {

    const [menu, setMenu] = React.useState("home");

    const { getTotalCartAmount, token, setToken } = useContext(StoreContext)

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

    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
        navigate("/");
    }

    return (
        <div className='navbar'>
            <Link to='/'><img src={assets.logo} alt="Food Del Logo" className='logo' /></Link>
            <ul className='navbar-menu'>
                <Link to='/' onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>home</Link>
                <Link to='/' onClick={(e) => { e.preventDefault(); handleMenuClick("menu", "explore-menu"); }} className={menu === "menu" ? "active" : ""}>menu</Link>
                <Link to='/' onClick={(e) => { e.preventDefault(); handleMenuClick("mobile-app", "app-download"); }} className={menu === "mobile-app" ? "active" : ""}>mobile-app</Link>
                <Link to='/' onClick={(e) => { e.preventDefault(); handleMenuClick("contact-us", "footer"); }} className={menu === "contact-us" ? "active" : ""} >contact us</Link>
            </ul>
            <div className="navbar-right">
                <img src={assets.search_icon} alt='' />
                <div className="navbar-search-icon">
                    <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
                    <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
                </div>
                {
                    !token ? <button onClick={() => setShowLogin(true)}>sign in</button>
                        : <div className='navbar-profile'>
                            <img src={assets.profile_icon} alt="" />
                            <ul className="navbar-profile-dropdown">
                                <li onClick={() => navigate('/myorders')}><img src={assets.bag_icon} alt="" />Orders</li>
                                <hr />
                                <li onClick={logout}><img src={assets.logout_icon} alt="" />Logout</li>
                            </ul>
                        </div>
                }
            </div>
        </div>
    )
}

export default Navbar