import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaSpa, FaPaintBrush, FaHeart, FaGift } from "react-icons/fa";
import aimage from '../assets/images/a2.avif';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/p1.webp';
import img2 from '../assets/images/p2.webp';
import img3 from '../assets/images/p3.webp';
import img4 from '../assets/images/p4.webp';
import img5 from '../assets/images/p5.webp';
import img6 from '../assets/images/p6.webp';
import img7 from '../assets/images/p7.webp';
import img8 from '../assets/images/p8.webp';
import img9 from '../assets/images/p9.webp';
import img10 from '../assets/images/p10.webp';
import img11 from '../assets/images/p11.webp';
import img12 from '../assets/images/p12.webp';
import img13 from '../assets/images/p13.webp';
import img14 from '../assets/images/p14.webp';
import img16 from '../assets/images/p16.webp';
import img17 from '../assets/images/p17.webp';
import img18 from '../assets/images/p18.webp';

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

 const [filter, setFilter] = useState("All");

  const galleryItems = [
    { id: 1, category: "Makeup", img: img1 },
    { id: 2, category: "Skincare", img: img2 },
    { id: 3, category: "Bridal", img: img3 },
    { id: 4, category: "Studio", img: img4 },
    { id: 5, category: "Makeup", img: img5 },
    { id: 6, category: "Skincare", img: img6 },
    { id: 7, category: "Bridal", img: img7 },
    { id: 8, category: "Studio", img: img8 },
    
 { id: 1, category: "Makeup", img: img9 },
    { id: 2, category: "Skincare", img: img10 },
    { id: 3, category: "Bridal", img: img11 },
    { id: 4, category: "Studio", img: img12 },
    { id: 5, category: "Makeup", img: img13 },
    { id: 6, category: "Skincare", img: img14 },
    { id: 5, category: "Makeup", img: img16 },

    { id: 7, category: "Bridal", img: img17 },
    { id: 8, category: "Studio", img: img18 },
    
  ];

  const filteredItems =
    filter === "All" ? galleryItems : galleryItems.filter((item) => item.category === filter);

 const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your inquiry! We’ll get back to you shortly.");
    setFormData({ name: "", email: "", phone: "", service: "", message: "" });
  };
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

  


    <div className="bg-light text-dark">
      {/* HERO SECTION */}
      <section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage:
            `url(${aimage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "90vh",
        }}
      >
        <div className="bg-dark bg-opacity-50 p-5 rounded">
          <h1 className="display-4 fw-bold mb-3">Welcome to Aurahaus</h1>
          <p className="lead mb-4">
            Where beauty meets confidence — discover expert skincare and makeup artistry.
          </p>
          <a href="/offers" className="btn btn-light btn-lg rounded-pill px-4">
            View Offers
          </a>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">Your Beauty, Our Passion</h2>
          <p className="lead text-muted mb-4">
            At <strong>PureForm Studio</strong>, we specialize in enhancing your natural glow through
            professional skincare and makeup services. Experience personalized beauty that feels
            effortless and authentic.
          </p>
          <a href="/about" className="btn btn-dark rounded-pill">
            Learn More
          </a>
        </div>
      </section>

 

  
    <section className="py-5 bg-light text-dark">
      <div className="container text-center">
        <h2 className="fw-bold mb-3">Our Beauty Gallery</h2>
        <p className="lead text-muted mb-5">
          A glimpse into our transformations and creative artistry at <strong>PureForm Studio</strong>.
        </p>

        {/* Filter Buttons */}
        <div className="mb-4">
          {["All", "Makeup", "Skincare", "Bridal", "Studio"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`btn btn-sm mx-1 rounded-pill ${
                filter === cat ? "btn-dark text-white" : "btn-outline-dark"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="row g-3 justify-content-center">
          {filteredItems.map((item) => (
            <div key={item.id} className="col-md-4 col-sm-6">
              <div className="overflow-hidden rounded shadow-sm position-relative gallery-item">
                <img
                  src={item.img}
                  alt={item.category}
                  className="img-fluid rounded gallery-img"
                  style={{ transition: "transform 0.4s ease" }}
                />
                <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-50 text-white opacity-0 hover-opacity">
                  <h6 className="fw-bold">{item.category}</h6>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inline CSS for hover effect */}
      <style>{`
        .gallery-item:hover .gallery-img {
          transform: scale(1.05);
        }
        .gallery-item:hover .hover-opacity {
          opacity: 1 !important;
          transition: opacity 0.3s ease-in-out;
        }
      `}</style>
    </section>
 


  
    <section className="py-5 bg-light text-dark">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Price Inquiry</h2>
          <p className="lead text-muted">
            Curious about our rates? Fill out this quick form and we’ll share personalized pricing details for your chosen services.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-sm border-0 p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your phone number"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Service Type</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="Bridal Makeup">Bridal Makeup</option>
                    <option value="Party Makeup">Party Makeup</option>
                    <option value="Facial & Skincare">Facial & Skincare</option>
                    <option value="Hair Styling">Hair Styling</option>
                    <option value="Body Spa">Body Spa</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Additional Details</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-control"
                    rows="3"
                    placeholder="Share more about what you’re looking for..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-dark w-100 rounded-pill fw-bold">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="text-center mt-5">
          <p className="text-muted">
            Prefer direct contact? Call us at <strong>+91 9487652880</strong> or visit our salon for instant quotes.
          </p>
        </div>
      </div>
    </section>
      {/* SERVICES SECTION */}
      <section className="py-5 bg-white">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">Our Signature Services</h2>
          <div className="row justify-content-center">
            <div className="col-md-5 col-lg-3 mb-4">
              <div className="card text-center p-4 border-0 shadow-sm">
                <FaSpa size={36} className="text-dark mb-3" />
                <h5 className="fw-bold mb-2">Luxury Facials</h5>
                <p className="text-muted mb-0">
                  Rejuvenating treatments designed to hydrate, purify, and renew your skin.
                </p>
              </div>
            </div>
            <div className="col-md-5 col-lg-3 mb-4">
              <div className="card text-center p-4 border-0 shadow-sm">
                <FaPaintBrush size={36} className="text-dark mb-3" />
                <h5 className="fw-bold mb-2">Makeup Artistry</h5>
                <p className="text-muted mb-0">
                  From natural glam to bridal perfection — makeup that enhances your true beauty.
                </p>
              </div>
            </div>
            <div className="col-md-5 col-lg-3 mb-4">
              <div className="card text-center p-4 border-0 shadow-sm">
                <FaHeart size={36} className="text-dark mb-3" />
                <h5 className="fw-bold mb-2">Skin Therapy</h5>
                <p className="text-muted mb-0">
                  Personalized treatments to target acne, pigmentation, and hydration balance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OFFERS PREVIEW */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">Special Offers</h2>
          <p className="text-muted mb-5">
            Treat yourself to our latest beauty packages and seasonal promotions.
          </p>
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-4 mb-4">
              <div className="card border-0 shadow-sm p-4 bg-white">
                <FaGift size={32} className="text-dark mb-3" />
                <h5 className="fw-bold mb-2">Glow Facial Combo</h5>
                <p className="text-muted">Enjoy 25% off all facial treatments this month!</p>
                <a href="/offers" className="btn btn-dark rounded-pill">
                  Claim Offer
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
<section className="py-5 bg-white text-dark">
  <div className="container">
    <h2 className="fw-bold text-center mb-5">Beauty & Skin Care Blog</h2>
    <div className="row">
      {[
        { title: "Top 5 Skincare Secrets", desc: "Discover daily routines to maintain glowing skin." },
        { title: "Makeup Trends 2025", desc: "Explore new looks that define modern beauty." },
        { title: "Pre-Bridal Skin Care Plan", desc: "Get ready for your big day with perfect skin." },
      ].map((b, i) => (
        <div key={i} className="col-md-4 mb-4">
          <div className="card border-0 shadow-sm h-100 p-4">
            <h5 className="fw-bold mb-2">{b.title}</h5>
            <p className="text-muted">{b.desc}</p>
            <a href="#" className="btn btn-dark btn-sm rounded-pill mt-auto">
              Read More
            </a>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* CTA SECTION */}
      <section className="py-5 mb-5 bg-warning text-white text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">Book Your Appointment Today</h2>
          <p className="lead mb-4">
            Step into a world of relaxation and expert care — you deserve it.
          </p>
          <a href="/contact" className="btn btn-light btn-lg rounded-pill px-4">
            Contact Us
          </a>
        </div>
      </section>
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
  
  export default Home;
  