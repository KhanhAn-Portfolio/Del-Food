import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../../assets/assets'

const ExploreMenu = ({ category, setCategory }) => {
    return (
        <div className='explore-menu' id='explore-menu'>
            <h1>Khám phá thực đơn</h1>
            <p className='explore-menu-text'>Khám phá đa dạng các món ăn ngon được tuyển chọn kỹ lưỡng bởi các đầu bếp hàng đầu. Từ những món ăn truyền thống đến những sáng tạo hiện đại, mọi bữa ăn đều được chế biến từ những nguyên liệu tốt nhất và phục vụ tươi ngon.</p>
            <div className="explore-menu-list">
                {menu_list.map((item, index) => {
                return (
                        <div onClick={()=>setCategory(prev=>prev===item.menu_name?"all" :item.menu_name)} key={index} className="explore-menu-list-item">
                            <img className={category===item.menu_name? "active" :""} src={item.menu_image} alt="" />
                            <p>{item.menu_name}</p>
                        </div>
                    )
                })}
            </div>
            <hr />
        </div>
    )
}

export default ExploreMenu