import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const GetProduct = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")

  const img_url = "https://stevehyrax.alwaysdata.net/static/images/"
  const navigate = useNavigate()

  const getProducts = async () => {
    setLoading("Please wait as we retrieve products")

    try {
      const response = await axios.get("https://stevehyrax.alwaysdata.net/api/get_product_details")
      setProducts(response.data)
      setLoading("")
    } catch (error) {
      setError(error.message)
    }
  }

  useEffect(() => {
    getProducts()
  }, []);

  return (
    <div className='row px-3'>
      <h3 className='text-dark mb-4'><b>Available Items</b></h3>

      {loading}
      {error}

      {products.map((product) => (
        <div className='col-md-3 mb-4' key={product.product_id}>
          <div className='card product-card shadow-sm h-100 border-0'>

            <div className='image-container'>
              <img
                src={img_url + product.product_photo}
                alt={product.product_photo}
                className='product_img'
              />
            </div>

            <div className='card-body d-flex flex-column'>
              <h5 className='text-dark fw-semibold'>
                {product.product_name}
              </h5>

              <p className='text-dark small flex-grow-1'>
                {product.product_description}
              </p>

              <div className='mt-2'>
                <b className='text-danger fs-5'>
                  Ksh. {product.product_cost}
                </b>

                <button
                  className='btn btn-dark mt-3 w-100 custom-btn'
                  onClick={() => navigate("/makepayment", { state: { product } })}
                >
                  Purchase now
                </button>
              </div>
            </div>

          </div>
        </div>
      ))}
    </div>
  )
}

export default GetProduct