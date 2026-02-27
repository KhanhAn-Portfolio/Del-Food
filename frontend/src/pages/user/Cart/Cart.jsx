import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../../context/StoreContext.jsx'
import { useNavigate } from 'react-router-dom';
import { formatVND } from '../../../utils/format.js'

const Cart = () => {

  const { cartItems, food_list, removeFromCart, getTotalCartAmount, url } = useContext(StoreContext);
  const navigate = useNavigate();

  const deliveryFee = getTotalCartAmount() === 0 ? 0 : 2

  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Món ăn</p>
          <p>Tên món</p>
          <p>Giá</p>
          <p>Số lượng</p>
          <p>Thành tiền</p>
          <p>Xóa</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <div key={index}>
                <div className='cart-items-title cart-items-item'>
                  <img src={url + "/images/" + item.image} alt="" />
                  <p>{item.name}</p>
                  <p>{formatVND(item.price)}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>{formatVND(item.price * cartItems[item._id])}</p>
                  <p onClick={() => removeFromCart(item._id)} className='cross'>x</p>
                </div>
                <hr />
              </div>
            )
          }
        })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Tổng cộng giỏ hàng</h2>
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
          <button onClick={() => navigate('/order')}>TIẾN HÀNH THANH TOÁN</button>
        </div>
      </div>
    </div>
  )
}

export default Cart
