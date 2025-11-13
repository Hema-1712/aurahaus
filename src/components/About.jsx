import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import icon1 from '../assets/images/a.avif';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



 
  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'pink' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        AURAHAUS
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-white d-flex align-items-center">Our Offer</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-white d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-white d-flex align-items-center">Get in Touch</Link>
        </li>
      
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-white d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-white d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        <li className="nav-item mx-2 py-2">
          <a href="tel:+919442482810" className="btn btn-success">
            📞 Call Us: +91 9442482810
          </a>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

        <div className="container mt-5 mb-5">
        <div className="row align-items-center">
          {/* Left Side - Image */}
          <div className="col-md-6 mb-4 mb-md-0">
            <img
              src={icon1}
              alt="Salon interior"
              className="img-fluid rounded shadow-sm"
            />
          </div>

          {/* Right Side - Text */}
          <div className="col-md-6">
            <h2 className="fw-bold mb-3">About Us</h2>
            <p className="lead mb-4">
              Welcome to <strong>AURAHAUS</strong> — where beauty meets
              precision.
            </p>
            <p>
              At <strong>AURAHAUS</strong>, we believe makeup is more than
              enhancement — it’s an expression of confidence and modern elegance.
              Every detail, from our curated products to our refined techniques,
              reflects our commitment to subtle, timeless beauty.
            </p>
            <h5 className="mt-4 mb-3">Our Philosophy</h5>
            <p className="fst-italic">Subtle. Sophisticated. Timeless.</p>
            <p>
              We focus on enhancing your natural beauty through personalized
              artistry and minimalism that never goes out of style.
            </p>

            <h5 className="mt-4 mb-3">Our Services</h5>
            <ul className="list-unstyled">
              <li>💄 Professional Makeup Application</li>
              <li>👰 Bridal & Event Looks</li>
              <li>🌿 Skin Prep & Glow Treatments</li>
              <li>🪞 Product Consultation & Workshops</li>
            </ul>

            <p className="mt-4">
              <strong>Our Promise:</strong> To make every client feel confident,
              radiant, and authentically beautiful.
            </p>
          </div>
        </div>
      </div>
     
      <div className="container text-center">
        <h2 className="fw-bold mb-5">Our Vision & Mission</h2>
        <div className="row justify-content-center">
          <div className="col-md-5 mb-4 mb-md-0">
            <div className="p-4 bg-white rounded shadow-sm h-100">
              <h4 className="fw-bold mb-3">Our Vision</h4>
              <p>
                To redefine modern beauty by celebrating individuality through
                precision, professionalism, and minimalism. We envision a world
                where every person feels confident in their natural elegance —
                empowered by simplicity, not overwhelmed by excess.
              </p>
            </div>
          </div>
          <div className="col-md-5">
            <div className="p-4 bg-white rounded shadow-sm h-100">
              <h4 className="fw-bold mb-3">Our Mission</h4>
              <p>
                To deliver refined beauty experiences built on expertise,
                artistry, and care. We aim to enhance each client’s authentic
                features through thoughtful techniques, premium products, and a
                calm, sophisticated environment.
              </p>
              <p className="fst-italic text-muted">
                At PureForm Studio, beauty isn’t created — it’s revealed.
              </p>
            </div>
          </div>
        </div>
      </div>
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               AURAHAUS
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
              <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
              <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> AURAHAUS &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default About;
  