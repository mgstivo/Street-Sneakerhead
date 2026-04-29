import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {

const [email, setEmail] = useState("")
const [password, setPassword] = useState("")

const [loading, setLoading] = useState("")
const [error, setError] = useState("")
const [success, setSuccess] = useState("")

const navigate = useNavigate()

const handleSignin = async (e) => {
  e.preventDefault()
  setLoading("Please wait...")

  try {
    const formData = new FormData();
    formData.append("email", email)
    formData.append("password", password)

    const response = await axios.post(
      "https://stevehyrax.alwaysdata.net/api/signin",
      formData
    );

    if (response.data.user) {
      setSuccess(response.data.message)
      setLoading("")
      localStorage.setItem("user", JSON.stringify(response.data.user))
      navigate("/")
    } else {
      setError(response.data.message)
      setLoading("")
    }

  } catch (error) {
    setError(error.message)
  }
}

return (
  <div className='row justify-content-center mt-5'>
    <div className='col-md-5'>

      <div className='card signin-card shadow-sm border-0 p-4'>

        <div className='text-center mb-4'>
          <h3 className='text-dark fw-semibold'><b>Welcome Back</b></h3>
          <p className='text-muted small'>Sign in to continue</p>
        </div>

        {/* Status messages */}
        {loading && <p className='text-dark small text-center'>{loading}</p>}
        {error && <p className='text-danger small text-center'>{error}</p>}
        {success && <p className='text-success small text-center'>{success}</p>}

        <form onSubmit={handleSignin} className='d-flex flex-column gap-3'>

          <input
            type="email"
            placeholder='Enter email'
            className='form-control custom-input'
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder='Enter password'
            className='form-control custom-input'
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className='btn btn-dark w-100 custom-btn'>
            Signin
          </button>

        </form>

        <p className='text-center mt-3 small'>
          Don't have an account?{" "}
          <Link to='/signup' className='text-dark fw-semibold'>
            Signup
          </Link>
        </p>

      </div>
    </div>
  </div>
)
}

export default Signin