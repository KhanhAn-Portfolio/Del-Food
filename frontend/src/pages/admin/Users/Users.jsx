import React, { useEffect, useState } from 'react';
import './Users.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { assets } from '../../../assets/admin/assets';

const Users = ({ url }) => {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [confirmDelete, setConfirmDelete] = useState(null);
    const token = localStorage.getItem("token");

    const fetchList = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${url}/api/user/all`, { headers: { Authorization: `Bearer ${token}` } });
            if (response.data.success) {
                setList(response.data.data);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error("Fetch users error:", error);
            toast.error("Lỗi khi tải danh sách người dùng");
        } finally {
            setLoading(false);
        }
    };

    const removeUser = async (userId) => {
        try {
            const response = await axios.delete(`${url}/api/user/${userId}`, { headers: { Authorization: `Bearer ${token}` } });
            if (response.data.success) {
                toast.success("Xóa người dùng thành công");
                setConfirmDelete(null);
                await fetchList();
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error("Delete user error:", error);
            toast.error("Lỗi khi xóa người dùng");
        }
    };

    useEffect(() => {
        fetchList();
    }, []);

    return (
        <div className='users-list add flex-col'>
            <p>Danh sách người dùng</p>
            {loading ? (
                <div className="loader"></div>
            ) : (
                <div className="users-table">
                    <div className="users-table-header">
                        <b>Họ tên</b>
                        <b>Tên đăng nhập</b>
                        <b>Email</b>
                        <b>Vai trò</b>
                        <b>Hành động</b>
                    </div>
                    {list.map((item, index) => {
                        return (
                            <div key={index} className='users-table-item'>
                                <p>{item.name}</p>
                                <p>{item.username}</p>
                                <p>{item.email}</p>
                                <p className='role-badge'>{item.role === 'admin' ? 'Quản trị' : 'Người dùng'}</p>
                                <div className='action-container'>
                                    {confirmDelete === item._id ? (
                                        <div className='confirm-box'>
                                            <span>Xóa?</span>
                                            <button onClick={() => removeUser(item._id)} className='confirm-yes'>Có</button>
                                            <button onClick={() => setConfirmDelete(null)} className='confirm-no'>Không</button>
                                        </div>
                                    ) : (
                                        <p onClick={() => setConfirmDelete(item._id)} className='cursor delete-icon'>X</p>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    );
};

export default Users;
