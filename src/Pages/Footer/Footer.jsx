import React from "react";
import "./Footer.css";
import SalonLogo from "../../assets/salon-logo.png";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row gy-4">
          {/* ===== About Section ===== */}
          <div className="col-md-5">
            <div className="d-flex align-items-start">
              <img src={SalonLogo} alt="SalonHub Logo" className="footer-logo me-3" />
              <div>
                <h5 className="fw-bold text-white">SalonHub Pakistan</h5>
                <p className="small mb-2">
                  SalonHub is Pakistan’s trusted platform for salon and beauty service bookings.
                  Book <strong>haircuts, facials, spa treatments,</strong> and grooming services
                  with top-rated professionals in your city.
                </p>
                <div className="d-flex  gap-1 mt-2">
                  <Link to="#" className="footer-btn">Salon Booking</Link>
                  <Link to="#" className="footer-btn">Beauty Services</Link>
                  <Link to="#" className="footer-btn">Spa Treatments</Link>
                </div>
              </div>
            </div>
          </div>

          {/* ===== Services ===== */}
          <div className="col-md-2">
            <h6 className="fw-bold mb-3 text-white">Salon Services</h6>
            <ul className="list-unstyled small">
              <li>› Haircut & Styling</li>
              <li>› Facial & Skin Care</li>
              <li>› Hair Coloring</li>
              <li>› Beard Grooming</li>
              <li>› Waxing Services</li>
              <li>› Bridal Makeup</li>
            </ul>
          </div>

          {/* ===== Service Cities ===== */}
          <div className="col-md-3">
            <h6 className="fw-bold mb-3 text-white">Service Cities</h6>
            <ul className="list-unstyled small">
              <li>Lahore</li>
              <li>Karachi</li>
              <li>Islamabad</li>
              <li>Rawalpindi</li>
              <li>Gujranwala</li>
              <li>Peshawar</li>
              <li className="text-light opacity-75">+20 More Cities →</li>
            </ul>
          </div>

          {/* ===== Contact ===== */}
          <div className="col-md-2">
            <h6 className="fw-bold mb-3 text-white">Contact & Support</h6>
            <p className="small mb-1">
              <i className="bi bi-geo-alt-fill me-2 text-pink"></i>Lahore, Punjab, Pakistan
            </p>
            <p className="small mb-1">
              <i className="bi bi-telephone-fill me-2 text-pink"></i>+92 300 1234567
            </p>
            <p className="small mb-1">
              <i className="bi bi-envelope-fill me-2 text-pink"></i>salonhub.pk@gmail.com
            </p>

            <div className="social-icons mt-3 d-flex gap-3">
              <a href="#" className="social-link"><i className="bi bi-facebook"></i></a>
              <a href="#" className="social-link"><i className="bi bi-twitter-x"></i></a>
              <a href="#" className="social-link"><i className="bi bi-instagram"></i></a>
              <a href="#" className="social-link"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>
        </div>

        <hr className="border-light opacity-25 my-4" />

        {/* ===== Footer Bottom ===== */}
        <div className="text-center small">
         <div className="d-flex justify-content-between">
             <p className="mb-0 text-light">
            © 2025 <span className="text-gradient fw-semibold">SalonHub Pakistan</span>. All rights reserved.
          </p>
          <p className="mt-1">
            <Link to="#" className="footer-link">Privacy Policy</Link> •{" "}
            <Link to="#" className="footer-link">Terms of Service</Link> •{" "}
            <Link to="#" className="footer-link">Cancellation Policy</Link>
          </p>
         </div>
          <p className="mt-2 text-light">
            Proudly serving <span className="text-gradient fw-bold">Pakistan</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
