import React, { useContext, useState } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../../context/StoreContext'
import axios from 'axios'
import { formatVND } from '../../../utils/format.js'

import { toast } from 'react-toastify'

const PlaceOrder = () => {

    const { getTotalCartAmount, token, food_list, cartItems, url } = useContext(StoreContext);
    const [data, setData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        zipcode: "",
        country: "",
        phone: ""
    })

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }))
    }

    const deliveryFee = getTotalCartAmount() === 0 ? 0 : 2

    const placeOrder = async (event) => {
        event.preventDefault();
        let orderItems = [];
        food_list.map((item) => {
            if (cartItems[item._id] > 0) {
                let itemInfo = item;
                itemInfo["quantity"] = cartItems[item._id]
                orderItems.push(itemInfo);
            }
        })
        let orderData = {
            address: data,
            items: orderItems,
            amount: getTotalCartAmount() + deliveryFee,
        }
        let response = await axios.post(url + "/api/order/place", orderData, { headers: { Authorization: `Bearer ${token}` } });
        if (response.data.success) {
            const { session_url } = response.data;
            window.location.replace(session_url);
        } else {
            toast.error("Đã xảy ra lỗi khi đặt hàng");
        }
    }

    return (
        <form onSubmit={placeOrder} className='place-order'>
            <div className="place-order-left">
                <p className="title">Thông tin giao hàng</p>
                <div className="multi-fields">
                    <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder='Tên' />
                    <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Họ' />
                </div>
                <input required name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Địa chỉ email' />
                <input required name='street' onChange={onChangeHandler} value={data.street} type="text" placeholder='Số nhà, tên đường' />
                <div className="multi-fields">
                    <input required name='city' onChange={onChangeHandler} value={data.city} type="text" placeholder='Thành phố' />
                    <input required name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder='Tỉnh/Trạng thái' />
                </div>
                <div className="multi-fields">
                    <input required name='zipcode' onChange={onChangeHandler} value={data.zipcode} type="text" placeholder='Mã bưu điện' />
                    <input required name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder='Quốc gia' />
                </div>
                <input required name='phone' onChange={onChangeHandler} value={data.phone} type="text" placeholder='Số điện thoại' />
            </div>
            <div className="place-order-right">
                <div className="cart-total">
                    <h2>Tổng giỏ hàng</h2>
                    <div>
                        <div className="cart-total-details">
                            <p>Tạm tính</p>
                            <p>{formatVND(getTotalCartAmount())}</p>
                        </div>
                        <hr />
                        <div className="cart-total-details">
                            <p>Phí vận chuyển</p>
                            <p>{formatVND(deliveryFee)}</p>
                        </div>
                        <hr />
                        <div className="cart-total-details">
                            <h3>Tổng cộng</h3>
                            <h3>{formatVND(getTotalCartAmount() + deliveryFee)}</h3>
                        </div>
                    </div>
                    <button type='submit'>Tiến hành thanh toán</button>
                </div>
            </div>
        </form>
    )
}

export default PlaceOrder
