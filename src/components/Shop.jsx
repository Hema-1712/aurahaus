import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaTint, FaSun, FaLeaf, FaMoon, FaSpa } from "react-icons/fa";
import { FaGift,  FaHeart, FaCrown } from "react-icons/fa";
  import { FaInstagram, FaFacebook } from "react-icons/fa";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

const tips = [
    {
      icon: <FaTint size={28} className="text-dark" />,
      title: "Hydrate Inside & Out",
      text: "Drink enough water daily and use a lightweight moisturizer to keep your skin barrier strong and healthy.",
    },
    {
      icon: <FaLeaf size={28} className="text-dark" />,
      title: "Gentle Cleansing",
      text: "Cleanse your face twice a day with a sulfate-free formula that respects your skin’s natural balance.",
    },
    {
      icon: <FaSpa size={28} className="text-dark" />,
      title: "Weekly Mask Therapy",
      text: "Incorporate a hydrating or detox mask weekly — choose clay for oily skin, or sheet masks for dry skin.",
    },
    {
      icon: <FaSun size={28} className="text-dark" />,
      title: "SPF Is Essential",
      text: "Protect your skin every day with broad-spectrum SPF 30+ — it’s the simplest and most powerful anti-aging step.",
    },
    {
      icon: <FaMoon size={28} className="text-dark" />,
      title: "Rest & Restore",
      text: "Good sleep equals good skin. Aim for 7–8 hours of rest each night to allow your skin to repair naturally.",
    },
  ];
const offers = [
    {
      icon: <FaSpa size={28} className="text-dark" />,
      title: "Glow Facial Package",
      desc: "Enjoy a full facial and head massage combo for a radiant glow.",
      price: "Save 25%",
      badge: "New",
    },
    {
      icon: <FaHeart size={28} className="text-dark" />,
      title: "Bridal Glam Deal",
      desc: "Get bridal makeup + skincare prep session at a special price.",
      price: "20% Off",
      badge: "Limited",
    },
    {
      icon: <FaGift size={28} className="text-dark" />,
      title: "Loyalty Rewards",
      desc: "Earn exclusive discounts and free add-ons with every visit.",
      price: "Join Now",
      badge: "Member Only",
    },
    {
      icon: <FaCrown size={28} className="text-dark" />,
      title: "Luxury Skin Therapy",
      desc: "Book 3 premium facials and get your 4th absolutely free.",
      price: "Buy 3 Get 1",
      badge: "Popular",
    },
  ];


 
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

  
    

  
    <section className="py-5 bg-light text-dark">
      <div className="container">
        <h2 className="fw-bold text-center mb-4">Skin Treatment Tips</h2>
        <p className="lead text-center mb-5">
          Professional skincare advice from <strong>PureForm Studio</strong> — designed to help you glow naturally.
        </p>

        <div className="row justify-content-center">
          {tips.map((tip, index) => (
            <div key={index} className="col-md-5 col-lg-4 mb-4">
              <div className="card border-0 shadow-sm h-100 text-center p-4 bg-white rounded">
                <div className="mb-3">{tip.icon}</div>
                <h5 className="fw-bold mb-2">{tip.title}</h5>
                <p className="text-muted">{tip.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <h5 className="fw-bold mb-2">Want Personalized Advice?</h5>
          <p>
            Book a professional skin consultation and let our experts design the perfect treatment plan for you.
          </p>
          <a href="/contact" className="btn btn-dark rounded-pill">
            Book a Consultation
          </a>
        </div>
      </div>
    </section>
  


  
    <section className="py-5 bg-light text-dark">
      <div className="container">
        <h2 className="fw-bold text-center mb-4">Exclusive Offers & Promotions</h2>
        <p className="lead text-center mb-5">
          Treat yourself — discover our seasonal offers designed to help you look and feel your best.
        </p>

        <div className="row justify-content-center">
          {offers.map((offer, index) => (
            <div key={index} className="col-md-5 col-lg-4 mb-4">
              <div className="card border-0 shadow-sm h-100 text-center p-4 bg-white rounded position-relative">
                <span
                  className="badge bg-dark position-absolute top-0 end-0 m-3"
                  style={{ fontSize: "0.8rem" }}
                >
                  {offer.badge}
                </span>
                <div className="mb-3">{offer.icon}</div>
                <h5 className="fw-bold mb-2">{offer.title}</h5>
                <p className="text-muted">{offer.desc}</p>
                <div className="fw-semibold text-dark mb-3">{offer.price}</div>
                <a href="/contact" className="btn btn-dark rounded-pill">
                  Book Now
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <h5 className="fw-bold">✨ Special Note</h5>
          <p className="text-muted">
            All offers are valid for a limited time. Book early to reserve your preferred slot!
          </p>
        </div>
      </div>
    </section>
 
<section className="py-5 bg-light text-dark text-center">
  <div className="container">
    <h2 className="fw-bold mb-4">What Our Clients Say</h2>
    <div className="row justify-content-center">
      {[
        { name: "Anjali M.", review: "The glow facial was amazing — my skin has never looked better!" },
        { name: "Priya R.", review: "Absolutely loved my bridal makeup! Flawless and natural." },
        { name: "Neha K.", review: "Warm, welcoming staff and top-notch treatments!" },
      ].map((t, i) => (
        <div key={i} className="col-md-5 col-lg-3 mb-4">
          <div className="card border-0 shadow-sm p-4 bg-white">
            <p className="text-muted fst-italic">“{t.review}”</p>
            <h6 className="fw-bold mt-3">– {t.name}</h6>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


<section className="py-5 text-dark bg-white text-center">
  <div className="container">
    <h2 className="fw-bold mb-4">Meet Our Experts</h2>
    <div className="row justify-content-center">
      {[
        { name: "Riya Sharma", role: "Senior Makeup Artist" },
        { name: "Aisha Patel", role: "Skincare Specialist" },
        { name: "Meera Das", role: "Hair & Beauty Expert" },
      ].map((member, i) => (
        <div key={i} className="col-md-4 mb-4">
          <div className="card border-0 shadow-sm p-4">
            
            <h5 className="fw-bold">{member.name}</h5>
            <p className="text-muted">{member.role}</p>
            <div>
              <a href="#" className="text-dark me-2"><FaInstagram /></a>
              <a href="#" className="text-dark"><FaFacebook /></a>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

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
  
  export default Shop;
  