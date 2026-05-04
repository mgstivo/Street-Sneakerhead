import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const MpesaPayment = () => {

  const location = useLocation()
  const product = location.state?.product

  const navigate = useNavigate()

  const [phone, setPhone] = useState("")
  const [status, setStatus] = useState("idle")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const [authChecked, setAuthChecked] = useState(false) // ✅ NEW

  const img_url = "https://stevehyrax.alwaysdata.net/static/images/"

  // 🔐 Protect page properly
  useEffect(() => {
    const token = localStorage.getItem("token")

    if (!token) {
      navigate("/signin")
      return
    }

    // Only redirect if product is truly missing
    if (!product) {
      navigate("/")
      return
    }

    // ✅ allow rendering only after checks pass
    setAuthChecked(true)

  }, [navigate, product])

  // ⛔ prevent UI from rendering before auth check
  if (!authChecked) {
    return (
      <div className="text-center mt-5">
        <p>Checking access...</p>
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setStatus("processing")
    setMessage("Sending STK push... Check your phone 📱")
    setError("")

    try {
      const token = localStorage.getItem("token")

      const formData = new FormData()
      formData.append("phone", phone)
      formData.append("amount", product.product_cost)

      const response = await axios.post(
        "https://modcom2026.alwaysdata.net/api/mpesa_payment",
        formData,
        {
          headers: {
            Authorization: token
          }
        }
      )

      if (response.data) {
        setStatus("success")
        setMessage("Payment request sent. Complete payment on your phone.")
      }

    } catch (err) {
      setStatus("error")
      setError("Payment failed. Try again.")
    }
  }

  // ✅ SUCCESS UI (no forced redirect)
  if (status === "success") {
    return (
      <div className="text-center mt-5">
        <div className="card p-4 shadow-sm">
          <h3 className="text-success">✅ Payment Initiated</h3>
          <p>{message}</p>

          {/* User decides where to go */}
          <button 
            className="btn btn-dark mt-3"
            onClick={() => navigate("/")}
          >
            Back to Shop
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className='row justify-content-center mt-4'>
      <h3 className='text-dark mb-4 text-center'><b>Make Payment</b></h3>

      <div className='col-md-4'>
        <div className='card payment-card shadow-sm border-0 p-3'>

          <div className='image-container mb-3'>
            <img
              src={img_url + product.product_photo}
              alt=""
              className='product_img'
            />
          </div>

          <div className='text-center mb-3'>
            <h5>{product.product_name}</h5>
            <h5 className='text-danger'>Ksh. {product.product_cost}</h5>
          </div>

          {/* STATUS */}
          {status === "processing" && (
            <p className='text-info text-center'>
              ⏳ Processing... Check your phone
            </p>
          )}

          {status === "error" && (
            <p className='text-danger text-center'>{error}</p>
          )}

          <form onSubmit={handleSubmit}>
            <input
              type="tel"
              placeholder='Enter phone number (254XXXXXXXX)'
              className='form-control mb-3'
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <button 
              className='btn btn-dark w-100'
              disabled={status === "processing"}
            >
              {status === "processing" ? "Processing..." : "Make Payment"}
            </button>
          </form>

        </div>
      </div>
    </div>
  )
}

export default MpesaPayment