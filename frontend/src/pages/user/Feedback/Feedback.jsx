import React, { useState } from 'react'
import './Feedback.css'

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
            <h1>Feedback</h1>
            <p className='feedback-subtitle'>We'd love to hear from you. Share your thoughts and help us improve.</p>

            {sent ? (
                <div className='feedback-success'>
                    <span>✅</span>
                    <p>Thank you for your feedback, <strong>{form.name}</strong>! Your email client should have opened. We appreciate you taking the time to write to us.</p>
                </div>
            ) : (
                <form className='feedback-form' onSubmit={onSubmit}>
                    <div className='feedback-field'>
                        <label htmlFor='name'>Full Name</label>
                        <input
                            id='name'
                            name='name'
                            type='text'
                            placeholder='Your full name'
                            value={form.name}
                            onChange={onChangeHandler}
                            required
                        />
                    </div>
                    <div className='feedback-field'>
                        <label htmlFor='email'>Email Address</label>
                        <input
                            id='email'
                            name='email'
                            type='email'
                            placeholder='Your email address'
                            value={form.email}
                            onChange={onChangeHandler}
                            required
                        />
                    </div>
                    <div className='feedback-field'>
                        <label htmlFor='message'>Message</label>
                        <textarea
                            id='message'
                            name='message'
                            rows='6'
                            placeholder='Write your feedback here...'
                            value={form.message}
                            onChange={onChangeHandler}
                            required
                        />
                    </div>
                    <button type='submit' className='feedback-submit'>Send Feedback</button>
                </form>
            )}
        </div>
    )
}

export default Feedback
