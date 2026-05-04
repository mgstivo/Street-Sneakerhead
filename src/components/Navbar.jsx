import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <section className="row">
      <div className="col-md-12 p-4">
        <nav className="navbar navbar-expand-md">
         <Link to="/" className="navbar-brand">
            <h3><b className="text-dark">Street Sneakerhead</b></h3>
          </Link>
          
          {/* Toggle button */}
          <button
            className="navbar-toggler custom-toggler"
            type="button"
            data-bs-target="#navcollapse"
            data-bs-toggle="collapse"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navcollapse">
            <div className="navbar-nav ms-auto gap-3">

              <Link to="/" className="nav-link p-0">
                <button className="btn btn-dark px-4 py-2 rounded-pill shadow-sm custom-btn">
                  Shop
                </button>
              </Link>

              <Link to="/addproduct" className="nav-link p-0">
                <button className="btn btn-dark px-4 py-2 rounded-pill shadow-sm custom-btn">
                  Add Item
                </button>
              </Link>

              <Link to="/signin" className="nav-link p-0">
                <button className="btn btn-dark px-4 py-2 rounded-pill shadow-sm custom-btn">
                  Signin
                </button>
              </Link>

              <Link to="/signup" className="nav-link p-0">
                <button className="btn btn-dark px-4 py-2 rounded-pill shadow-sm custom-btn">
                  Signup
                </button>
              </Link>

            </div>
          </div>

        </nav>
      </div>
    </section>
  );
};

export default Navbar;