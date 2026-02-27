import React from 'react'
import './Home.css'
import Header from '../../../components/user/Header/Header.jsx'
import ExploreMenu from '../../../components/user/ExploreMenu/ExploreMenu.jsx'
import FoodDisplay from '../../../components/user/FoodDisplay/FoodDisplay.jsx'

const Home = () => {
    const [category, setCategory] = React.useState("all");
    const [search, setSearch] = React.useState("");

    return (
        <div>
            <Header />
            <ExploreMenu category={category} setCategory={setCategory} />
            <FoodDisplay category={category} search={search} setSearch={setSearch} />
        </div>
    )
}

export default Home
