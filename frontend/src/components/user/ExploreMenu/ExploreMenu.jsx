import React from 'react'
import './ExploreMenu.css'
import { menu_list } from '../../../assets/assets'

const ExploreMenu = ({ category, setCategory }) => {
    return (
        <div className='explore-menu' id='explore-menu'>
            <h1>Explore our Menu</h1>
            <p className='explore-menu-text'>Discover a wide variety of delicious dishes carefully curated by our expert chefs. From traditional favorites to modern innovations, every meal is prepared with the finest ingredients and served fresh. Browse through our complete menu and find your perfect meal today!</p>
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