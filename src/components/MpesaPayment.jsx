import React, { useState } from 'react'
import { useLocation } from 'react-router-dom';
import axios from 'axios';

const MpesaPayment = () => {
  const { product } = useLocation().state || {};
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const img_url = "https://stevehyrax.alwaysdata.net/static/images/"

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("Please wait as we process the transaction")

    try {
      const formData = new FormData()
      formData.append("phone", phone)
      formData.append("amount", product.product_cost)

      const response = await axios.post(
        "https://modcom2026.alwaysdata.net/api/mpesa_payment",
        formData
      )
      console.log(response.data)
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <div className='row justify-content-center mt-4'>
      <h3 className='text-dark mb-4 text-center'><b>Make Payment</b></h3>

      <div className='col-md-4'>
        <div className='card payment-card shadow-sm border-0 p-3'>

          {/* Image */}
          <div className='image-container mb-3'>
            <img
              src={img_url + product.product_photo}
              alt={product.product_photo}
              className='product_img'
            />
          </div>

          {/* Product Info */}
          <div className='text-center mb-3'>
            <h5 className='fw-semibold text-dark'>
              {product.product_name}
            </h5>
            <h5 className='text-danger'>
              Ksh. {product.product_cost}
            </h5>
          </div>

          {/* Messages */}
          {message && <p className='text-dark small text-center'>{message}</p>}
          {error && <p className='text-danger small text-center'>{error}</p>}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <input
              type="tel"
              placeholder='Enter phone number'
              className='form-control custom-input mb-3'
              onChange={(e) => setPhone(e.target.value)}
            />

            <button className='btn btn-dark w-100 custom-btn'>
              Make payment
            </button>
          </form>

        </div>
      </div>
    </div>
  )
}

export default MpesaPayment