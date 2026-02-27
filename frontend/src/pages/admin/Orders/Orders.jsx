import React, { useState, useEffect } from 'react'
import './Orders.css'
import { toast } from 'react-toastify'
import axios from 'axios'
import { assets } from '../../../assets/admin/assets'
import { formatVND } from '../../../utils/format.js'

const Orders = ({ url }) => {
    const [orders, setOrders] = useState([])
    const [searchTerm, setSearchTerm] = useState('')

    const fetchAllOrders = async () => {
        const response = await axios.get(url + '/api/order/list')
        if (response.data.success) {
            setOrders(response.data.data)
        } else {
            toast.error('Error')
        }
    }

    const statusHandler = async (event, orderId) => {
        const response = await axios.post(url + '/api/order/status', {
            orderId,
            status: event.target.value,
        })
        if (response.data.success) {
            await fetchAllOrders()
        }
    }

    useEffect(() => {
        fetchAllOrders()
    }, [])

    const filteredOrders = orders.filter(order =>
        order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (order.address.firstName + ' ' + order.address.lastName).toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className='order add'>
            <h3>Trang quản lý đơn hàng</h3>
            <div className='search-container'>
                <input
                    type="text"
                    placeholder="Tìm theo Mã đơn hàng hoặc Tên khách hàng"
                    className="search-bar"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <img src={assets.search_icon} alt="" />
            </div>
            <div className="order-list">
                {filteredOrders.map((order, index) => (
                    <div key={index} className='order-item'>
                        <img src={assets.parcel_icon} alt="" />
                        <div>
                            <p className='order-item-food'>
                                {order.items.map((item, index) => {
                                    if (index === order.items.length - 1) {
                                        return item.name + ' x ' + item.quantity
                                    } else {
                                        return item.name + ' x ' + item.quantity + ', '
                                    }
                                })}
                            </p>
                            <p className="order-item-name">{order.address.firstName + ' ' + order.address.lastName}</p>
                            <div className="order-item-address">
                                <p>{order.address.street + ','}</p>
                                <p>{order.address.city + ', ' + order.address.state + ', ' + order.address.country + ', ' + order.address.zipcode}</p>
                            </div>
                            <p className='order-item-phone'>{order.address.phone}</p>
                        </div>
                        <p>Món: {order.items.length}</p>
                        <p>{formatVND(order.amount)}</p>
                        <select onChange={(event) => statusHandler(event, order._id)} value={order.status} className='order-status'>
                            <option value="Food Processing">Đang chế biến</option>
                            <option value="Out for delivery">Đang giao hàng</option>
                            <option value="Delivered">Đã giao hàng</option>
                        </select>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Orders
