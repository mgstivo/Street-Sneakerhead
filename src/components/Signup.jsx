import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {

const [username, setUsername] = useState("")
const [email, setEmail] = useState("")
const [phone, setPhone] = useState("")
const [password, setPassword] = useState("")

const [loading, setLoading] = useState("")
const [error, setError] = useState("")
const [success, setSuccess] = useState("")

const submitSignupDetails = async (e) => {
  e.preventDefault()
  setLoading("Please wait...")

  try {
    const formData = new FormData();
    formData.append("username", username);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("password", password);

    const response = await axios.post(
      "https://stevehyrax.alwaysdata.net/api/signup",
      formData
    );

    setSuccess(response.data.success)
    setLoading("")

    // reset values
    setUsername("")
    setEmail("")
    setPhone("")
    setPassword("")
  } catch (error) {
    setError(error.message)
  }
}

return (
  <div className='row justify-content-center mt-5'>
    <div className='col-md-5'>

      <div className='card signup-card shadow-sm border-0 p-4'>

        <div className='text-center mb-4'>
          <h3 className='text-dark fw-semibold'><b>Create Account</b></h3>
          <p className='text-muted small'>Join and start shopping</p>
        </div>

        {/* Status messages */}
        {loading && <p className='text-dark small text-center'>{loading}</p>}
        {error && <p className='text-danger small text-center'>{error}</p>}
        {success && <p className='text-success small text-center'>{success}</p>}

        <form onSubmit={submitSignupDetails} className='d-flex flex-column gap-3'>

          <input
            type="text"
            placeholder='Enter username'
            className='form-control custom-input'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder='Enter email'
            className='form-control custom-input'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder='Enter phone (+254xxxxxxxxx)'
            className='form-control custom-input'
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder='Enter password'
            className='form-control custom-input'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className='btn btn-dark w-100 custom-btn'>
            Signup
          </button>

        </form>

        <p className='text-center mt-3 small'>
          Already have an account?{" "}
          <Link to='/signin' className='text-dark fw-semibold'>
            Signin
          </Link>
        </p>

      </div>
    </div>
  </div>
)
}

export default Signup