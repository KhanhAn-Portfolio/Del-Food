import React, { useState } from 'react'
import './Feedback.css'
import { assets } from '../../../assets/assets'

const Feedback = () => {
    const [form, setForm] = useState({ name: '', email: '', message: '' })
    const [sent, setSent] = useState(false)

    const onChangeHandler = (e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    const onSubmit = (e) => {
        e.preventDefault()
        const subject = encodeURIComponent(`Feedback from ${form.name}`)
        const body = encodeURIComponent(form.message)
        window.location.href = `mailto:anngockhanh0145@gmail.com?subject=${subject}&body=${body}`
        setSent(true)
    }

    return (
        <div className='feedback-page'>
            <h1>Góp ý</h1>
            <p className='feedback-subtitle'>Chúng tôi rất mong nhận được phản hồi từ bạn. Hãy chia sẻ suy nghĩ của bạn để giúp chúng tôi hoàn thiện hơn.</p>

            {sent ? (
                <div className='feedback-success'>
                    <span>✅</span>
                    <p>Cảm ơn bạn đã đóng góp ý kiến, <strong>{form.name}</strong>! Ứng dụng email của bạn sẽ được mở. Chúng tôi trân trọng thời gian bạn dành cho chúng tôi.</p>
                </div>
            ) : (
                <form className='feedback-form' onSubmit={onSubmit}>
                    <div className='feedback-field'>
                        <label htmlFor='name'>Họ và tên</label>
                        <input
                            id='name'
                            name='name'
                            type='text'
                            placeholder='Họ và tên của bạn'
                            value={form.name}
                            onChange={onChangeHandler}
                            required
                        />
                    </div>
                    <div className='feedback-field'>
                        <label htmlFor='email'>Địa chỉ Email</label>
                        <input
                            id='email'
                            name='email'
                            type='email'
                            placeholder='Địa chỉ email của bạn'
                            value={form.email}
                            onChange={onChangeHandler}
                            required
                        />
                    </div>
                    <div className='feedback-field'>
                        <label htmlFor='message'>Nội dung góp ý</label>
                        <textarea
                            id='message'
                            name='message'
                            rows='6'
                            placeholder='Nhập ý kiến của bạn tại đây...'
                            value={form.message}
                            onChange={onChangeHandler}
                            required
                        />
                    </div>
                    <button type='submit' className='feedback-submit'>Gửi ý kiến</button>
                </form>
            )}

            <div className='feedback-extra'>
                <div className='feedback-info-section'>
                    <h2>Tại sao ý kiến của bạn lại quan trọng</h2>
                    <p>
                        Tại FoodDel, chúng tôi có sứ mệnh cung cấp trải nghiệm giao đồ ăn tốt nhất
                        có thể. Phản hồi của bạn là công cụ quý giá nhất mà chúng tôi có để đạt được điều đó.
                        Cho dù đó là một lời khen ngợi cho một bữa ăn ngon hay một gợi ý để cải thiện,
                        chúng tôi luôn đọc từng tin nhắn và sử dụng chúng để nâng cao dịch vụ của mình.
                    </p>
                </div>

                <div className='feedback-faq'>
                    <h2>Câu hỏi thường gặp</h2>
                    <div className='faq-grid'>
                        <div className='faq-item'>
                            <h3>Giao hàng mất bao lâu?</h3>
                            <p>Thông thường khoảng 30-45 phút tùy thuộc vào vị trí của bạn và thời gian chế biến của nhà hàng.</p>
                        </div>
                        <div className='faq-item'>
                            <h3>Làm cách nào để hủy đơn hàng?</h3>
                            <p>Bạn có thể hủy đơn hàng qua mục 'Đơn hàng của tôi' trong vòng 5 phút kể từ khi đặt hàng.</p>
                        </div>
                        <div className='faq-item'>
                            <h3>Nếu thức ăn bị nguội thì sao?</h3>
                            <p>Vui lòng liên hệ với bộ phận hỗ trợ ngay lập tức qua biểu mẫu này hoặc hotline của chúng tôi. Chúng tôi sẽ giải quyết thỏa đáng.</p>
                        </div>
                        <div className='faq-item'>
                            <h3>Có dịch vụ giao hàng không tiếp xúc không?</h3>
                            <p>Có, tất cả các đơn hàng của chúng tôi đều được giao không tiếp xúc theo mặc định để đảm bảo an toàn tối đa.</p>
                        </div>
                    </div>
                </div>

                <div className='feedback-social'>
                    <h2>Kết nối với chúng tôi</h2>
                    <p>Theo dõi chúng tôi trên mạng xã hội để cập nhật những thông tin mới nhất, khuyến mãi và cảm hứng ẩm thực.</p>
                    <div className='social-icons-container'>
                        <img src={assets.facebook_icon} alt="Facebook" />
                        <img src={assets.twitter_icon} alt="Twitter" />
                        <img src={assets.linkedin_icon} alt="LinkedIn" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Feedback
