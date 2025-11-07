import React from "react";
import "./About.css";
import AboutUs from "../../assets/about us.png";
function About() {
  return (
    <section className="about-section py-5 mt-4">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="fw-bold text-gradient mb-3">
            About SalonHub - Pakistan’s Leading Salon Booking Platform
          </h1>
          <p className="text-muted fs-5">
            Making beauty and grooming services accessible, reliable, and
            effortless for everyone in Pakistan.
          </p>
        </div>
        <div className="row align-items-center mb-5">
          <div className="col-md-6 mb-4 mb-md-0">
            <h3 className="fw-bold text-dark mb-3">Our Story</h3>
            <div className="underline"></div>
            <p className="text-muted mt-3">
              SalonHub was founded with a simple mission — to revolutionize how
              Pakistan books salon appointments. We understand the frustration
              of endless calls, uncertain availability, and last-minute
              surprises. That’s why we built a digital solution that connects
              you directly with verified salons and top beauty professionals
              across the country.
            </p>
            <p className="text-muted">
              Since our launch in 2024, SalonHub has become one of Pakistan’s
              most trusted salon booking platforms — offering convenience,
              transparency, and top-quality beauty experiences from your
              favorite salons and spas.
            </p>
          </div>
          <div className="col-md-6 text-center">
            <img
              src={AboutUs}
              alt="Pakistani Salon - SalonHub"
              className="img-fluid rounded-4 shadow"
            />
          </div>
        </div>
        <div className="offer-section mt-5">
          <h3 className="fw-bold text-dark text-center mb-4">What We Offer</h3>
          <div className="underline mx-auto mb-5"></div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="offer-card p-4 h-100">
                <h5 className="fw-semibold mb-2">
                  💇 Wide Range of Beauty Services
                </h5>
                <p className="text-muted">
                  From haircuts and styling to facials, waxing, manicures,
                  pedicures, and bridal makeup — everything you need in one
                  place.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="offer-card p-4 h-100">
                <h5 className="fw-semibold mb-2">✅ Verified Salon Partners</h5>
                <p className="text-muted">
                  Every salon listed on SalonHub is carefully verified for
                  service quality and professional standards to ensure your
                  satisfaction.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="offer-card p-4 h-100">
                <h5 className="fw-semibold mb-2">🕒 Real-Time Availability</h5>
                <p className="text-muted">
                  Instantly view available time slots and book appointments that
                  perfectly fit your schedule — no waiting, no confusion.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="offer-card p-4 h-100">
                <h5 className="fw-semibold mb-2">
                  ⭐ Genuine Customer Reviews
                </h5>
                <p className="text-muted">
                  Get real feedback from genuine customers. Make confident
                  booking decisions based on trusted experiences.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="offer-card p-4 h-100">
                <h5 className="fw-semibold mb-2">💳 Secure Online Payments</h5>
                <p className="text-muted">
                  Choose from multiple payment methods with complete security,
                  transparency, and instant confirmations.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="offer-card p-4 h-100">
                <h5 className="fw-semibold mb-2">🌍 Nationwide Coverage</h5>
                <p className="text-muted">
                  Book top salon services in major cities — Lahore, Karachi,
                  Islamabad, Rawalpindi, Faisalabad, Multan, and more.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* mission section */}
        <h2 className="mt-3">Our Mission & Vision</h2>
        <div className="container mission-section shadow mt-4 mb-5 py-4">
          <h3 className="fw-bold text-dark text-center mb-3">Our Mission</h3>
          <div className="underline mx-auto mb-4"></div>
          <p
            className="text-muted fs-5 mx-auto text-center"
            style={{ maxWidth: "850px" }}
          >
            To make quality beauty and grooming services accessible and
            affordable for every Pakistani by leveraging technology to create a
            seamless and transparent salon booking experience.
          </p>
        </div>
        {/* ===== Vision Section ===== */}
        <div className="container vision-section shadow mt-4 mb-5 py-4">
          <h3 className="fw-bold text-dark text-center mb-3">Our Vision</h3>
          <div className="underline mx-auto mb-4"></div>
          <p
            className="text-muted fs-5 mx-auto text-center"
            style={{ maxWidth: "850px" }}
          >
            To become Pakistan’s most trusted beauty services platform —
            revolutionizing the way people discover, book, and experience salon
            services while empowering local beauty businesses to grow and
            thrive.
          </p>
        </div>
        {/* ===== Why Choose SalonHub ===== */}
        <section className="why-choose-section py-5">
          <div className="container">
            <h3 className="fw-bold text-dark text-center mb-3">
              Why Choose <span className="text-gradient">SalonHub?</span>
            </h3>
            <div className="underline mx-auto mb-5"></div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="choose-card h-100 p-4 text-center shadow-sm">
                  <i className="bi bi-shield-check fs-1 text-pink mb-3"></i>
                  <h5 className="fw-semibold mb-2">100% Verified Salons</h5>
                  <p className="text-muted">
                    Every partner salon is thoroughly verified for quality and
                    hygiene standards.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="choose-card h-100 p-4 text-center shadow-sm">
                  <i className="bi bi-calendar-check fs-1 text-pink mb-3"></i>
                  <h5 className="fw-semibold mb-2">Easy Online Booking</h5>
                  <p className="text-muted">
                    Book appointments in less than 2 minutes with our
                    user-friendly platform.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="choose-card h-100 p-4 text-center shadow-sm">
                  <i className="bi bi-cash-stack fs-1 text-pink mb-3"></i>
                  <h5 className="fw-semibold mb-2">Best Price Guarantee</h5>
                  <p className="text-muted">
                    Competitive pricing with no hidden charges for all beauty
                    services.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="choose-card h-100 p-4 text-center shadow-sm">
                  <i className="bi bi-headset fs-1 text-pink mb-3"></i>
                  <h5 className="fw-semibold mb-2">24/7 Customer Support</h5>
                  <p className="text-muted">
                    Dedicated support team to help with all your booking needs
                    and queries.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="choose-card h-100 p-4 text-center shadow-sm">
                  <i className="bi bi-stars fs-1 text-pink mb-3"></i>
                  <h5 className="fw-semibold mb-2">Wide Service Range</h5>
                  <p className="text-muted">
                    From basic grooming to premium spa treatments — everything
                    in one place.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="choose-card h-100 p-4 text-center shadow-sm">
                  <i className="bi bi-lightning-charge fs-1 text-pink mb-3"></i>
                  <h5 className="fw-semibold mb-2">Instant Confirmation</h5>
                  <p className="text-muted">
                    Get immediate booking confirmation with all service details.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* ===== Our Commitment to Quality ===== */}
        <section className="commitment-section py-5">
          <div className="container text-center">
            <h3 className="fw-bold text-dark mb-3">
              Our Commitment to Quality
            </h3>
            <div className="underline mx-auto mb-4"></div>
            <p
              className="text-muted fs-5 mx-auto mb-3"
              style={{ maxWidth: "850px" }}
            >
              At <span className="text-gradient fw-semibold">SalonHub</span>,
              quality is at the heart of everything we do. We carefully partner
              only with salons that uphold the highest standards of hygiene,
              professionalism, and service excellence.
            </p>
            <p
              className="text-muted fs-5 mx-auto"
              style={{ maxWidth: "850px" }}
            >
              From your first click to your final look, we ensure a smooth,
              transparent, and satisfying experience. Our goal is simple — to
              help you feel confident and cared for, every time you book through{" "}
              <span className="text-gradient fw-semibold">SalonHub</span>.
            </p>
          </div>
        </section>
        {/* ===== Customer Reviews Section ===== */}
        <section className="reviews-section py-5">
          <div className="container text-center">
            <h3 className="fw-bold text-dark mb-3">What Our Customers Say</h3>
            <div className="underline mx-auto mb-5"></div>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="review-card p-4 h-100 shadow-sm">
                  <p className="text-muted fst-italic">
                    “SalonHub made booking so easy! The stylist was amazing, and
                    I loved how smooth the process was. Highly recommend!”
                  </p>
                  <h6 className="fw-semibold text-gradient mt-3 mb-0">
                    Ayesha Khan
                  </h6>
                  <small className="text-muted">Lahore</small>
                </div>
              </div>

              <div className="col-md-4">
                <div className="review-card p-4 h-100 shadow-sm">
                  <p className="text-muted fst-italic">
                    “Finally, a platform that actually works in Pakistan! Booked
                    a facial in minutes and got instant confirmation.”
                  </p>
                  <h6 className="fw-semibold text-gradient mt-3 mb-0">
                    Sana Malik
                  </h6>
                  <small className="text-muted">Karachi</small>
                </div>
              </div>

              <div className="col-md-4">
                <div className="review-card p-4 h-100 shadow-sm">
                  <p className="text-muted fst-italic">
                    “Excellent experience every time. The team at SalonHub
                    really cares about quality and customer satisfaction.”
                  </p>
                  <h6 className="fw-semibold text-gradient mt-3 mb-0">
                    Maham Javed
                  </h6>
                  <small className="text-muted">Islamabad</small>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Join Community Salon hub */}
        <section className="community-section py-5">
          <div className="container text-center p-5 shadow rounded-4">
            <h3 className="fw-bold text-dark mb-3">
              Join the SalonHub Community
            </h3>
            <p className="text-muted fs-5 mb-4">
              Thousands of satisfied customers across Pakistan trust SalonHub
              for their beauty and grooming needs. Experience the difference
              today!
            </p>

            <div className="d-flex flex-column flex-md-row justify-content-center gap-3 mt-4">
              <button className="btn btn-light px-4 py-2 fw-semibold shadow-sm appointBtn">
                Book Your First Appointment
              </button>
              <button className="btn contact-btn px-4 py-2 fw-semibold shadow-sm">
                Contact Us
              </button>
            </div>
          </div>

          {/* ===== Thank You Section ===== */}
          <div className="thankyou-text text-center mt-4 px-3">
            <p className="text-muted fs-5 mb-1">
              Thank you for choosing{" "}
              <span className="fw-semibold text-pink">SalonHub</span>. We look
              forward to helping you look and feel your best!
            </p>
            <p className="fw-semibold text-dark">
              SalonHub — Your trusted partner for online salon booking in
              Pakistan 🇵🇰
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}

export default About;
