import React from 'react'
import './AboutUs.css'

const AboutUs = () => {
    return (
        <div className='about-us'>
            <div className='about-hero'>
                <h1>Về <span>FoodDel</span></h1>
                <p>Mang những món ăn ngon nhất từ các nhà hàng hàng đầu đến tận cửa nhà bạn.</p>
            </div>

            <div className='about-section'>
                <h2>Hành trình của chúng tôi</h2>
                <p>
                    Bắt đầu từ năm 2024, FoodDel ra đời từ một khao khát đơn giản về dịch vụ giao hàng tốt hơn.
                    Chúng tôi nhận ra rằng mặc dù có nhiều lựa chọn, nhưng khoảng cách giữa "món ăn ngon" và
                    "giao hàng tươi sống" thường quá xa. Chúng tôi bắt đầu thu hẹp khoảng cách đó bằng cách
                    kết hợp công nghệ tiên tiến với niềm đam mê ẩm thực địa phương.
                </p>
            </div>

            <div className='about-section'>
                <h2>FoodDel là gì?</h2>
                <p>
                    FoodDel là một nền tảng giao đồ ăn trực tuyến kết nối những người yêu ẩm thực với các
                    nhà hàng địa phương yêu thích của họ. Cho dù bạn đang thèm một bữa ăn nhẹ hay một bữa ăn đầy đủ,
                    chúng tôi giúp bạn dễ dàng khám phá, đặt hàng và thưởng thức những món ăn tuyệt vời — tất cả
                    ngay tại sự thoải mái trong ngôi nhà của bạn.
                </p>
            </div>

            <div className='about-section'>
                <h2>Sứ mệnh của chúng tôi</h2>
                <p>
                    Sứ mệnh của chúng tôi rất đơn giản: giúp mọi người tiếp cận được thức ăn ngon. Chúng tôi tin rằng
                    một bữa ăn tuyệt vời không bao giờ nên xa hơn vài cú nhấp chuột. Chúng tôi hợp tác với các nhà hàng
                    chú trọng chất lượng và nỗ lực hết mình để đảm bảo mọi đơn hàng đều đến nơi tươi ngon, đúng giờ
                    và chính xác như mong đợi.
                </p>
            </div>

            <div className='about-how-it-works'>
                <h2>Cách thức hoạt động</h2>
                <div className='steps-container'>
                    <div className='step'>
                        <div className='step-number'>1</div>
                        <h3>Khám phá</h3>
                        <p>Khám phá hàng trăm thực đơn địa phương để tìm chính xác món bạn đang thèm.</p>
                    </div>
                    <div className='step'>
                        <div className='step-number'>2</div>
                        <h3>Đặt hàng</h3>
                        <p>Tùy chỉnh bữa ăn của bạn, thanh toán an toàn và thư giãn trong khi chúng tôi xử lý phần còn lại.</p>
                    </div>
                    <div className='step'>
                        <div className='step-number'>3</div>
                        <h3>Giao hàng</h3>
                        <p>Các tài xế của chúng tôi mang thức ăn đến tận cửa nhà bạn, luôn tươi ngon và nóng hổi.</p>
                    </div>
                </div>
            </div>

            <div className='about-cards'>
                <div className='about-card'>
                    <div className='about-card-icon'>🚀</div>
                    <h3>Giao hàng nhanh</h3>
                    <p>Chúng tôi ưu tiên tốc độ mà không làm giảm sự cẩn thận. Đơn hàng của bạn được theo dõi theo thời gian thực từ bếp đến cửa.</p>
                </div>
                <div className='about-card'>
                    <div className='about-card-icon'>🍽️</div>
                    <h3>Thực phẩm chất lượng</h3>
                    <p>Mọi nhà hàng trên FoodDel đều được kiểm duyệt kỹ lưỡng để đảm bảo tiêu chuẩn chất lượng và vệ sinh thực phẩm cao.</p>
                </div>
                <div className='about-card'>
                    <div className='about-card-icon'>📱</div>
                    <h3>Đặt hàng dễ dàng</h3>
                    <p>Khám phá thực đơn, tùy chỉnh thực đơn và thanh toán trong vài giây. Không rắc rối, không phiền phức.</p>
                </div>
            </div>

            <div className='about-cta'>
                <h2>Bạn đã sẵn sàng thưởng thức?</h2>
                <p>Tham gia cùng hàng ngàn khách hàng hài lòng và trải nghiệm dịch vụ giao đồ ăn tốt nhất trong thành phố.</p>
                <button onClick={() => window.scrollTo(0, 0)} className='cta-button'>Đặt ngay</button>
            </div>
        </div>
    )
}

export default AboutUs
