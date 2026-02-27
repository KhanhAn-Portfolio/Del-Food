import React from 'react'
import './AboutUs.css'

const AboutUs = () => {
    return (
        <div className='about-us'>
            <div className='about-hero'>
                <h1>About <span>DelFood</span></h1>
                <p>Bringing the best food from top restaurants straight to your door.</p>
            </div>

            <div className='about-section'>
                <h2>What is DelFood?</h2>
                <p>
                    DelFood is an online food delivery platform that connects food lovers with their
                    favourite local restaurants. Whether you're craving a quick snack or a full meal,
                    we make it easy to discover, order, and enjoy great food — all from the comfort
                    of your home.
                </p>
            </div>

            <div className='about-section'>
                <h2>Our Mission</h2>
                <p>
                    Our mission is simple: make good food accessible to everyone. We believe that a
                    great meal should never be more than a few clicks away. We partner with
                    quality-focused restaurants and work hard to ensure every order arrives fresh,
                    on time, and exactly as expected.
                </p>
            </div>

            <div className='about-cards'>
                <div className='about-card'>
                    <div className='about-card-icon'>🚀</div>
                    <h3>Fast Delivery</h3>
                    <p>We prioritise speed without sacrificing care. Your order is tracked in real time from kitchen to door.</p>
                </div>
                <div className='about-card'>
                    <div className='about-card-icon'>🍽️</div>
                    <h3>Quality Food</h3>
                    <p>Every restaurant on DelFood is carefully vetted to ensure consistently high food quality and hygiene standards.</p>
                </div>
                <div className='about-card'>
                    <div className='about-card-icon'>📱</div>
                    <h3>Easy Ordering</h3>
                    <p>Browse menus, customise your order, and check out in seconds. No hassle, no fuss.</p>
                </div>
            </div>
        </div>
    )
}

export default AboutUs
