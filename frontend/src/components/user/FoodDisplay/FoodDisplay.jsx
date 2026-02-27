import React, { useState, useEffect } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../../context/StoreContext.jsx'
import FoodItem from '../FoodItem/FoodItem.jsx'

const PAGE_SIZE = 16

const FoodDisplay = ({ category, search, setSearch }) => {
  const { food_list } = React.useContext(StoreContext)
  const [currentPage, setCurrentPage] = useState(1)

  const filtered = food_list?.filter(item => {
    const matchesCategory = category === 'all' || category === item.category
    const matchesSearch = !search || item.name.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  }) ?? []

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  // Reset to page 1 when category or search changes
  useEffect(() => {
    setCurrentPage(1)
  }, [category, search])

  return (
    <div className='food-display' id='food-display'>
      <div className='food-display-header'>
        <h2>Món ăn nổi bật gần bạn</h2>
        <div className='food-search-bar'>
          <input
            type='text'
            placeholder='Tìm kiếm món ăn...'
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className='food-search-clear' onClick={() => setSearch('')}>✕</button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className='food-no-results'>Không tìm thấy kết quả cho "{search}"</p>
      ) : (
        <div className="food-display-list">
          {paginated.map((item, index) => (
            <FoodItem
              key={index}
              id={item._id}
              name={item.name}
              price={item.price}
              description={item.description}
              image={item.image}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && filtered.length > 0 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage(p => p - 1)}
            disabled={currentPage === 1}
          >
            &laquo; Trước
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              className={`pagination-btn${currentPage === page ? ' active' : ''}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}

          <button
            className="pagination-btn"
            onClick={() => setCurrentPage(p => p + 1)}
            disabled={currentPage === totalPages}
          >
            Sau &raquo;
          </button>
        </div>
      )}
    </div>
  )
}

export default FoodDisplay
