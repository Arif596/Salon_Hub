import React from "react";
import "./Home.css";
import {
  servicesData,
  chooseData,
  CityName,
  FAQs,
} from "../../Constants/HomeData";
import Footer from "../Footer/Footer";

function Home() {
  return (
    <>
      {/* ===== Hero Section ===== */}
      <section className="container mt-2 p-5 bg-white rounded-4 shadow text-center home-container animate-fade-in">
        <h1 className="text-primary mb-4 fw-bold">
          Welcome to <span className="text-danger">SalonHub</span> –{" "}
          <span className="text-warning">Book Salon Appointment Online</span>
        </h1>

        <p className="lead text-secondary mb-4">
          Discover the easiest way to{" "}
          <strong>book salon appointments online</strong>! Find the best{" "}
          <strong>beauty salons near you</strong>, browse services, and
          <strong> book your perfect time slot</strong> — all in just a few
          clicks.
          <strong> Hair salon booking</strong>, <strong>spa services</strong>,
          and <strong> beauty treatments</strong> made simple.
        </p>

        <button
          className="btn text-white fw-medium rounded-pill shadow btn-animated"
          style={{
            padding: "12px 24px",
            background: "linear-gradient(to right, #9333ea, #ec4899)",
          }}
        >
          <i className="bi bi-calendar-check  me-2"></i>
          Book Salon Appointment Now
        </button>
      </section>

      {/* ===== Popular Services ===== */}
      <section className="container mt-5 py-5 bg-light rounded-4">
        <h4 className="text-center mb-5 fw-bold gradient-title">
          Popular Salon Services in Pakistan
        </h4>
        <div className="row justify-content-center">
          {servicesData.map((card, i) => (
            <div
              key={i}
              className="col-md-4 mb-4 animate-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="card service-card shadow-sm text-center">
                <div className="card-body">
                  <h5 className="card-title gradient-text fw-bold mb-3">
                    {card.title}
                  </h5>
                  <p className="card-text text-secondary">{card.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Why Choose SalonHub ===== */}
      <section className="container mt-5 py-5 bg-white rounded-4 shadow-sm">
        <h4 className="text-center mb-5 fw-bold gradient-title">
          Why Choose SalonHub for Online Booking?
        </h4>
        <div className="row justify-content-center">
          {chooseData.map((card, i) => (
            <div
              key={i}
              className="col-md-4 mb-4 animate-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="card choose-card text-center">
                <div className="card-body">
                  <div className="icon mb-3 fs-1">{card.icon}</div>
                  <h5 className="card-title gradient-text fw-bold mb-3">
                    {card.title}
                  </h5>
                  <p className="card-text text-secondary">{card.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* City Section */}
      <section className="container mt-5 py-5 bg-light rounded-4">
        <h4 className="text-center mb-5 fw-bold gradient-title">
          Book Salon Services in Major Pakistan Cities
        </h4>

        {/* City Cards */}
        <div className="row justify-content-center">
          {CityName.map((city, index) => (
            <div key={index} className="col-md-2 col-sm-6 mb-3">
              <div className="city-card shadow-sm p-3 text-center rounded-3">
                <h6 className="fw-bold text-secondary">{city}</h6>
              </div>
            </div>
          ))}
        </div>

        {/* End Text */}
        <div className="text-center mt-4">
          <h6 className="fw-semibold text-muted">
            And many more cities across Pakistan!{" "}
            <span className="text-primary">
              Find local beauty salons and spas in your area.
            </span>
          </h6>
        </div>
      </section>
      {/* Question Section */}
      <section className="container mt-5 py-5 bg-light rounded-4">
        <h4 className="text-center mb-5 fw-bold gradient-title">
          Frequently Asked Questions – Salon Booking
        </h4>

        <div className="accordion" id="faqAccordion">
          {FAQs.map((faq, index) => (
            <div className="accordion-item mb-3" key={index}>
              <h2 className="accordion-header" id={`heading${index}`}>
                <button
                  className="accordion-button collapsed fw-semibold"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse${index}`}
                  aria-expanded="false"
                  aria-controls={`collapse${index}`}
                >
                  {faq.question}
                </button>
              </h2>
              <div
                id={`collapse${index}`}
                className="accordion-collapse collapse"
                aria-labelledby={`heading${index}`}
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body text-secondary">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* ===== Final CTA Section ===== */}
      <section className="container text-center py-5 my-5 cta-section rounded-4 shadow-sm">
        <h2 className="fw-bold mb-3 gradient-title">
          Ready to Book Your Salon Appointment?
        </h2>
        <p className="lead text-secondary mb-4">
          Join thousands of satisfied customers who book their beauty services
          through <span className="text-pink fw-semibold">SalonHub</span>.
        </p>
        <button className="btn btn-lg text-white fw-semibold rounded-pill px-5 py-3 shadow cta-btn">
          <i className="bi bi-calendar-check  me-2"></i>
          Book Your Favorite Salon Now!
        </button>
        <p className="mt-3 text-muted small">
          Easy booking • Best salons • Real-time availability • Secure payments
        </p>
      </section>
    </>
  );
}

export default Home;
