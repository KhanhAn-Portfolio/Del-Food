import React, { useState, useEffect } from 'react'
import './List.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import { formatVND } from '../../../utils/format.js'

const List = ({ url }) => {
    const [list, setList] = useState([])

    const fetchList = async () => {
        const response = await axios.get(`${url}/api/food/list`)
        if (response.data.success) {
            setList(response.data.data)
        } else {
            toast.error('Error')
        }
    }

    const removeFood = async (foodId) => {
        const response = await axios.post(`${url}/api/food/remove`, { id: foodId })
        await fetchList()
        if (response.data.success) {
            toast.success(response.data.message)
        } else {
            toast.error('Error')
        }
    }

    useEffect(() => {
        fetchList()
    }, [])

    return (
        <div className='list add flex-col'>
            <p>Tất cả món ăn</p>
            <div className="list-table">
                <div className="list-table-format title">
                    <b>Ảnh</b>
                    <b>Tên</b>
                    <b>Danh mục</b>
                    <b>Giá</b>
                    <b>Hành động</b>
                </div>
                {list.map((item, index) => (
                    <div key={index} className="list-table-format">
                        <img src={`${url}/images/` + item.image} alt="" />
                        <p>{item.name}</p>
                        <p>{item.category}</p>
                        <p>{formatVND(item.price)}</p>
                        <p onClick={() => removeFood(item._id)} className='cursor'>x</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default List
