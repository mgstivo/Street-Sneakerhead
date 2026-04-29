import React from "react";
import { Link } from "react-router-dom";

const FooterSection = () => {
  return (
    <section className="row background-black mt-4 p-4">
      
      {/* Quick Links */}
      <div className="col-md-4">
        <h3 className="text-center text-dark">Quick Links</h3>
        <ul className="list-unstyled text-center">
          <li>
            <Link to="/" className="text-dark text-decoration-none">
              Shop
            </Link>
          </li>
          <li>
            <Link to="/signup" className="text-dark text-decoration-none">
              Signup
            </Link>
          </li>
          <li>
            <Link to="/signin" className="text-dark text-decoration-none">
              Signin
            </Link>
          </li>
        </ul>
      </div>

      {/* Contact Info */}
      <div className="col-md-4 text-dark text-center">
        <h3>Contact Us</h3>

        <p>
          📍 Nairobi, Kenya
        </p>

        <p>
          📞 +254 724 638 589
        </p>

        <p>
          📧 info@streetsneakerhead.com
        </p>
      </div>

      {/* Stay Connected */}
      <div className="col-md-4">
        <h3 className="text-center text-dark">Stay connected</h3>
        <br />
        <br />

        <a href="https://www.facebook.com" className="text-dark">
          <img src="/images/fb.png" alt="Facebook" />
        </a> <br />

        <a href="https://www.instagram.com" className="text-dark">
          <img src="/images/in.png" alt="Instagram" />
        </a> <br />

        <a href="https://www.x.com" className="text-dark">
          <img src="/images/x.png" alt="X" />
        </a> <br /> 
      </div> 

    </section>
  );
};

export default FooterSection;