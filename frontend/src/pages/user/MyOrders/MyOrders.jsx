import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import { StoreContext } from '../../../context/StoreContext';
import axios from 'axios';
import { assets } from '../../../assets/assets';
import { formatVND } from '../../../utils/format.js'

const MyOrders = () => {

    const { url, token } = useContext(StoreContext);
    const [data, setData] = useState([]);

    const fetchOrders = async () => {
        const response = await axios.post(url + "/api/order/userorders", {}, { headers: { Authorization: `Bearer ${token}` } });
        setData(response.data.data);
    }

    const trackOrder = (orderId) => {
        fetchOrders();
    }

    useEffect(() => {
        if (token) {
            fetchOrders();
        }
    }, [token])

    return (
        <div className='my-orders'>
            <h2>Đơn hàng của tôi</h2>
            <div className="container">
                {data.map((order, index) => {
                    return (
                        <div key={index} className='my-orders-order'>
                            <img src={assets.parcel_icon} alt="" />
                            <p>{order.items.map((item, index) => {
                                if (index === order.items.length - 1) {
                                    return item.name + " x " + item.quantity
                                }
                                else {
                                    return item.name + " x " + item.quantity + ", "
                                }
                            })}</p>
                            <p>{formatVND(order.amount)}</p>
                            <p>Số lượng món: {order.items.length}</p>
                            <p><span>&#x25cf;</span> <b>{
                                order.status === "Food Processing" ? "Đang chế biến" :
                                order.status === "Out for delivery" ? "Đang giao hàng" :
                                order.status === "Delivered" ? "Đã giao hàng" : order.status
                            }</b></p>
                            <button onClick={() => trackOrder(order._id)}>Theo dõi đơn hàng</button>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default MyOrders
