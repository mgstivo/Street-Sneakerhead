import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const AddProduct = () => {

const navigate = useNavigate()

const [product_name, setProductName] = useState('')
const [product_description, setProductDescription] = useState('')
const [product_cost, setProductCost] = useState('')
const [product_photo, setProductPhoto] = useState('')

const [loading, setLoading] = useState('')
const [error, setError] = useState('')
const [success, setSuccess] = useState('')

// 🔐 Access control
useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"))

  if (!user) {
    navigate("/signin")
  } else if (
    user.email !== "admin@gmail.com" ||
    user.password !== "1234"
  ) {
    navigate("/signin")
  }
}, [navigate])

// ✅ Logout function
const handleLogout = () => {
  localStorage.removeItem("user")
  navigate("/signin")
}

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading("Please wait...")
  setError("")
  setSuccess("")

  try {
    const formData = new FormData();
    formData.append("product_name", product_name)
    formData.append("product_description", product_description)
    formData.append("product_cost", product_cost)
    formData.append("product_photo", product_photo)

    const response = await axios.post(
      "https://stevehyrax.alwaysdata.net/api/add_products",
      formData
    )

    setLoading("")
    setSuccess(response.data.success)

    // Clear form
    setProductName('')
    setProductDescription('')
    setProductCost('')
    setProductPhoto('')

  } catch (error) {
    setLoading("")
    setError(error.message)
  }
}

return (
  <div className='row justify-content-center p-4'>

    <div className='col-md-6'>

      <div className='card add-card shadow-sm border-0 p-4'>

        {/* 🔝 Header with Logout */}
        <div className='d-flex justify-content-between align-items-center mb-3'>
          <h4 className='text-dark m-0'>Add Product</h4>

          <div className='d-flex gap-2'>
            <Link to="/" className='btn btn-dark btn-sm custom-btn'>
              View Shop
            </Link>

            <button 
              onClick={handleLogout} 
              className='btn btn-danger btn-sm'
            >
              Logout
            </button>
          </div>
        </div>

        {/* Status messages */}
        {loading && <p className='text-dark small'>{loading}</p>}
        {error && <p className='text-danger small'>{error}</p>}
        {success && <p className='text-success small'>{success}</p>}

        <form onSubmit={handleSubmit} className='d-flex flex-column gap-3'>

          <input
            type="text"
            placeholder="Product name"
            className='form-control custom-input'
            value={product_name}
            onChange={(e) => setProductName(e.target.value)}
            required
          />

          <textarea
            placeholder="Product Description"
            className="form-control custom-input"
            rows="3"
            value={product_description}
            onChange={(e) => setProductDescription(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Product cost"
            className='form-control custom-input'
            value={product_cost}
            onChange={(e) => setProductCost(e.target.value)}
            required
          />

          <div className='file-upload'>
            <label className='file-label'>
              Upload Product Photo
              <input
                type="file"
                accept='image/*'
                onChange={(e) => setProductPhoto(e.target.files[0])}
                required
              />
            </label>
          </div>

          <button type="submit" className='btn btn-dark w-100 custom-btn'>
            Add Product
          </button>

        </form>

      </div>
    </div>
  </div>
)
}

export default AddProduct