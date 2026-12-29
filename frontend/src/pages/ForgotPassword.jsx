import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const ForgotPassword = () => {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/auth/user/forgot-password`,
        formData,
      { withCredentials:true }
    )

      alert(res.data.message)
      navigate('/')

    } catch (err) {
      alert(err.response?.data?.message || 'Something went wrong')
    }
  }

  return (
    <div className='min-h-screen bg-gray-800 flex justify-center items-center p-5'>

      <form
        onSubmit={handleSubmit}
        className='max-w-md w-full bg-white p-6 rounded-2xl space-y-4'
      >

        <h1 className='text-2xl font-bold text-center'>
          Forgot Password
        </h1>

        <input
          type='email'
          name='email'
          placeholder='Enter your email'
          value={formData.email}
          onChange={handleChange}
          required
          className='w-full border-2 p-3 rounded-lg'
        />

        <input
          type='password'
          name='password'
          placeholder='Enter new password'
          value={formData.password}
          onChange={handleChange}
          required
          className='w-full border-2 p-3 rounded-lg'
        />

        <button
          type='submit'
          className='w-full bg-green-500 text-white p-3 rounded-lg'
        >
          Update Password
        </button>

        <button
          type='button'
          onClick={() => navigate('/')}
          className='w-full text-blue-600'
        >
          Back to Login
        </button>

      </form>
    </div>
  )
}

export default ForgotPassword