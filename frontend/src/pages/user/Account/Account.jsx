import React, { useContext, useState, useEffect } from 'react';
import './Account.css';
import { StoreContext } from '../../../context/StoreContext';
import axios from 'axios';
import { toast } from 'react-toastify';

import PasswordInput from '../../../components/shared/PasswordInput/PasswordInput';

const Account = () => {
    const { url, token, logout } = useContext(StoreContext);
    const [data, setData] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
        address: ""
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: ""
    });

    const [loading, setLoading] = useState(true);
    const [isEditMode, setIsEditMode] = useState(false);

    const fetchProfile = async () => {
        try {
            const response = await axios.get(url + "/api/user/profile", { headers: { Authorization: `Bearer ${token}` } });
            if (response.data.success) {
                setData(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching profile:", error);
            toast.error("Không thể tải thông tin hồ sơ");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            fetchProfile();
        }
    }, [token]);

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const onPasswordChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setPasswordData(prev => ({ ...prev, [name]: value }));
    };

    const onProfileSave = async (event) => {
        event.preventDefault();
        try {
            const response = await axios.put(url + "/api/user/profile", data, { headers: { Authorization: `Bearer ${token}` } });
            if (response.data.success) {
                toast.success("Cập nhật hồ sơ thành công");
                setIsEditMode(false);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            toast.error("Lỗi khi cập nhật hồ sơ");
        }
    };

    const onPasswordSubmit = async (event) => {
        event.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmNewPassword) {
            toast.error("Mật khẩu mới không khớp");
            return;
        }

        try {
            const response = await axios.put(url + "/api/user/change-password", {
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword
            }, { headers: { Authorization: `Bearer ${token}` } });

            if (response.data.success) {
                toast.success("Đổi mật khẩu thành công");
                setPasswordData({ currentPassword: "", newPassword: "", confirmNewPassword: "" });
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            toast.error("Lỗi khi đổi mật khẩu");
        }
    };

    if (loading) return <div className="loader"></div>;

    return (
        <div className='account-page'>
            <div className="account-container">
                <div className="account-header">
                    <h2>Quản lý tài khoản</h2>
                    <button type='button' onClick={logout} className='logout-btn'>Đăng xuất</button>
                </div>

                <div className="account-section">
                    <div className="section-header">
                        <h3>Thông tin cá nhân</h3>
                        {!isEditMode && <button onClick={() => setIsEditMode(true)} className='edit-btn'>Chỉnh sửa hồ sơ</button>}
                    </div>

                    <form onSubmit={onProfileSave}>
                        <div className="input-group">
                            <label>Họ và tên</label>
                            {isEditMode ? <input name='name' onChange={onChangeHandler} value={data.name} type="text" required /> : <span>{data.name}</span>}
                        </div>
                        <div className="input-group">
                            <label>Tên đăng nhập</label>
                            {isEditMode ? <input name='username' onChange={onChangeHandler} value={data.username} type="text" required /> : <span>{data.username}</span>}
                        </div>
                        <div className="input-group">
                            <label>Email (Chỉ xem)</label>
                            <span>{data.email}</span>
                        </div>
                        <div className="input-group">
                            <label>Số điện thoại</label>
                            {isEditMode ? <input name='phone' onChange={onChangeHandler} value={data.phone} type="text" /> : <span>{data.phone || "Chưa thiết lập"}</span>}
                        </div>
                        <div className="input-group">
                            <label>Địa chỉ giao hàng</label>
                            {isEditMode ? <textarea name='address' onChange={onChangeHandler} value={data.address}></textarea> : <span>{data.address || "Chưa thiết lập"}</span>}
                        </div>

                        {isEditMode && (
                            <div className="form-actions">
                                <button type='submit' className='save-btn'>Lưu thay đổi</button>
                                <button type='button' onClick={() => { setIsEditMode(false); fetchProfile(); }} className='cancel-btn'>Hủy</button>
                            </div>
                        )}
                    </form>
                </div>

                <div className="account-section">
                    <h3>Đổi mật khẩu</h3>
                    <form onSubmit={onPasswordSubmit}>
                        <div className="input-group">
                            <label>Mật khẩu hiện tại</label>
                            <PasswordInput name='currentPassword' onChange={onPasswordChangeHandler} value={passwordData.currentPassword} placeholder='Nhập mật khẩu hiện tại' required={true} />
                        </div>
                        <div className="input-group">
                            <label>Mật khẩu mới</label>
                            <PasswordInput name='newPassword' onChange={onPasswordChangeHandler} value={passwordData.newPassword} placeholder='Nhập mật khẩu mới' required={true} />
                        </div>
                        <div className="input-group">
                            <label>Xác nhận mật khẩu mới</label>
                            <PasswordInput name='confirmNewPassword' onChange={onPasswordChangeHandler} value={passwordData.confirmNewPassword} placeholder='Xác nhận mật khẩu mới' required={true} />
                        </div>
                        <button type='submit' className='change-pwd-btn'>Cập nhật mật khẩu</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Account;
