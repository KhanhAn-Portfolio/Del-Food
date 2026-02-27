import React, { useContext, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../../assets/assets';
import { useNavigate } from 'react-router-dom';
import { StoreContext } from '../../../context/StoreContext';
import axios from "axios"
import PasswordInput from '../../shared/PasswordInput/PasswordInput';

import { toast } from 'react-toastify';

const LoginPopup = ({ setShowLogin }) => {

    const { url, setToken } = useContext(StoreContext)
    const navigate = useNavigate();

    const [currState, setCurrState] = React.useState("Đăng nhập");
    const [data, setData] = useState({
        name: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    })
    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }))
    }

    const onLogin = async (event) => {
        event.preventDefault()

        if (currState === "Đăng ký" && data.password !== data.confirmPassword) {
            toast.error("Mật khẩu không khớp");
            return;
        }

        let newUrl = url;
        let submitData = {
            username: data.username,
            password: data.password
        };

        if (currState === "Đăng nhập") {
            newUrl += "/api/user/login"
        } else {
            newUrl += "/api/user/register"
            submitData = {
                name: data.name,
                username: data.username,
                email: data.email,
                password: data.password
            };
        }

        try {
            const response = await axios.post(newUrl, submitData);

            if (response.data.success) {
                setToken(response.data.token, response.data.role);
                setShowLogin(false)

                if (response.data.role === 'admin') {
                    navigate('/admin');
                }
                toast.success(currState === "Đăng nhập" ? "Đăng nhập thành công" : "Đăng ký thành công");
            }
            else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.error("Auth error:", error);
            toast.error("Xác thực thất bại. Vui lòng thử lại.");
        }
    }


    return (
        <div className="login-popup">
            <form onSubmit={onLogin} className="login-popup-container">
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
                </div>
                <div className="login-popup-inputs">
                    {currState === "Đăng nhập" ? <></> : (
                        <>
                            <input name='name' onChange={onChangeHandler} value={data.name} type="text" placeholder='Tên của bạn' required />
                            <input name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email của bạn' required />
                        </>
                    )}

                    <input name='username' onChange={onChangeHandler} value={data.username} type="text" placeholder='Tên đăng nhập' required />
                    
                    <PasswordInput 
                        name='password' 
                        onChange={onChangeHandler} 
                        value={data.password} 
                        placeholder='Mật khẩu' 
                        required={true} 
                    />
                    
                    {currState === "Đăng ký" && (
                        <PasswordInput 
                            name='confirmPassword' 
                            onChange={onChangeHandler} 
                            value={data.confirmPassword} 
                            placeholder='Xác nhận mật khẩu' 
                            required={true} 
                        />
                    )}
                </div>
                <button type='submit'>
                    {currState === "Đăng ký" ? "Tạo tài khoản" : "Đăng nhập"}
                </button>
                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>Bằng cách tiếp tục, bạn đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của chúng tôi.</p>
                </div>
                {currState === "Đăng nhập"
                    ? <p>Tạo tài khoản mới? <span onClick={() => setCurrState("Đăng ký")}>Nhấn vào đây</span></p>
                    : <p>Đã có tài khoản? <span onClick={() => setCurrState("Đăng nhập")}>Đăng nhập tại đây</span></p>}
            </form>
        </div>
    )
}

export default LoginPopup