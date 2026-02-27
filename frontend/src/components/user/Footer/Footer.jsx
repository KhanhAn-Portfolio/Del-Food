import React from 'react'
import './Footer.css'
import { assets } from '../../../assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <div className='footer' id='footer'>
            <div className="footer-content">
                <div className="footer-content-left">
                    <img src={assets.logo} alt="FoodDel Logo" />
                    <p>FoodDel mang đến cho bạn trải nghiệm giao đồ ăn tuyệt vời nhất. Từ những công thức nấu ăn chính thống đến dịch vụ giao hàng nhanh chóng, chúng tôi đảm bảo mọi bữa ăn đều tươi ngon khi đến bàn ăn của bạn.</p>
                    <div className="footer-social-icons">
                        <img src={assets.facebook_icon} alt="Facebook" />
                        <img src={assets.twitter_icon} alt="Twitter" />
                        <img src={assets.linkedin_icon} alt="LinkedIn" />
                    </div>
                </div>
                <div className="footer-content-center">
                    <h2>CÔNG TY</h2>
                    <ul>
                        <li><Link to='/'>Trang chủ</Link></li>
                        <li><Link to='/about'>Về chúng tôi</Link></li>
                        <li><Link to='/feedback'>Góp ý</Link></li>
                        <li>Chính sách bảo mật</li>
                    </ul>
                </div>
                <div className="footer-content-right">
                    <h2>LIÊN HỆ</h2>
                    <ul>
                        <li>Hotline: 0866188005</li>
                        <li>Email: anngockhanh0145@gmail.com</li>
                    </ul>
                </div>
            </div>
            <hr />
            <p className="footer-copyright">
                © 2024 FoodDel. Tất cả quyền được bảo lưu.
            </p>
        </div>
    )
}

export default Footer