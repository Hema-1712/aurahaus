import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Sup() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Add user message to chat
    setChatHistory([
      ...chatHistory,
      { sender: "You", text: message },
      { sender: "PureForm Support", text: "Thanks for your message! We’ll get back to you shortly." },
    ]);

    setMessage("");
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const faqs = [
    {
      q: "How can I book an appointment?",
      a: "You can book directly through our website or call us at +1 (234) 567-8901.",
    },
    {
      q: "Do you offer bridal packages?",
      a: "Yes, we provide customized bridal and event makeup packages.",
    },
    {
      q: "Are your products cruelty-free?",
      a: "Absolutely! We use only premium, cruelty-free, and skin-safe products.",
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


    <section className="py-5  text-dark">
      <div className="container">
        <h2 className="fw-bold text-center mb-4">Help & Support</h2>
        <p className="lead text-center mb-5">
          Need help? Chat with us or browse our FAQs below.
        </p>

        {/* FAQ Section */}
        <div className="row justify-content-center mb-5">
          <div className="col-md-8">
            {faqs.map((item, index) => (
              <div key={index} className="mb-3 p-4 border rounded bg-white shadow-sm">
                <h5 className="fw-bold">{item.q}</h5>
                <p className="mb-0">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Chat / Support Form */}
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="p-4 bg-white rounded shadow-sm">
              <h4 className="fw-bold mb-3 text-center">Live Support Chat</h4>

              <div className="border rounded p-3 mb-3" style={{ height: "250px", overflowY: "auto" }}>
                {chatHistory.length === 0 ? (
                  <p className="text-muted text-center mt-5">
                    👋 Welcome! Type your question below to start chatting.
                  </p>
                ) : (
                  chatHistory.map((msg, i) => (
                    <div key={i} className={`mb-2 ${msg.sender === "You" ? "text-end" : "text-start"}`}>
                      <span
                        className={`d-inline-block px-3 py-2 rounded ${
                          msg.sender === "You"
                            ? "bg-dark text-white"
                            : "bg-light border text-dark"
                        }`}
                      >
                        <strong>{msg.sender}:</strong> {msg.text}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleSubmit}>
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <button type="submit" className="btn btn-dark">
                    Send
                  </button>
                </div>
              </form>

              {showSuccess && (
                <div className="alert alert-success mt-3 p-2 text-center" role="alert">
                  ✅ Message sent successfully!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Contact Fallback */}
        <div className="text-center mt-5">
          <p className="mb-1">Still need help? Email us at:</p>
          <a
            href="mailto:support@aurahaus.com"
            className="fw-semibold text-decoration-none text-dark"
          >
            support@aurahaus.com
          </a>
        </div>
      </div>
    </section>
 <div className="container mt-5 mb-5">
        <h2 className="fw-bold text-center mb-4">Book an Appointment</h2>
        <div className="row justify-content-center">
          <div className="col-md-6">
            <form>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" placeholder="Your name" />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="you@example.com" />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows="4" placeholder="Tell us what you need..."></textarea>
              </div>
              <button className="btn btn-dark w-100 rounded-pill" type="submit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div> 
     
  <section className="py-5 bg-light text-dark text-center">
  <div className="container">
    <h2 className="fw-bold mb-4">Membership & Rewards</h2>
    <p className="lead mb-5">
      Join our beauty club to unlock exclusive offers, discounts, and free treatments.
    </p>
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card border-0 shadow-sm p-4 bg-white">
          <h5 className="fw-bold mb-3">PureForm Gold Membership</h5>
          <ul className="list-unstyled text-muted mb-3">
            <li>💆 10% off all facials</li>
            <li>💄 Free makeup trial every 3 months</li>
            <li>🎁 Birthday facial gift</li>
          </ul>
          <Link to="/contact" className="btn btn-dark rounded-pill">
            Join Now
          </Link>
        </div>
      </div>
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
  
  export default Sup;
  