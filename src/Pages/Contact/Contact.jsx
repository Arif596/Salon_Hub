import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <>
      {/* ===== Contact Section ===== */}
      <section className="container mt-4 py-4 shadow rounded-4 bg-light text-center">
        <h2 className="text-primary mb-3">
          Contact SalonHub – Customer Support & Salon Booking Assistance
        </h2>

        <p className="text-muted mb-4">
          SalonHub – Pakistan’s most trusted online salon booking platform.{" "}
          <br />
          Whether you need help with bookings, have questions about beauty
          services, or wish to share feedback — our support team is here for you
          24/7.
        </p>

        <hr className="w-50 mx-auto mb-4" />

        <h4 className="text-primary mb-2">Quick Support</h4>
        <p className="text-muted mb-2">
          For urgent salon booking queries or technical assistance, reach out to
          us directly at:
        </p>

        <p className="fw-semibold fs-5 text-dark">
          📧 salonhub.business@gmail.com
        </p>
      </section>

      {/* Contact Form */}
      <section className="contact-section container my-5 shadow-lg rounded-3 overflow-hidden">
        <div className="row g-0">
          {/* ===== Left Gradient Info Section ===== */}
          <div className="col-md-5 contact-info text-white p-5">
            <h2 className="fw-bold mb-3">Get in Touch with SalonHub</h2>
            <p className="mb-5">
              We're here to help with all your{" "}
              <strong>salon booking needs</strong> and{" "}
              <strong>beauty service inquiries</strong> across Pakistan.
            </p>

            <div className="d-flex align-items-start mb-4">
              <i className="bi bi-envelope-fill fs-2 me-3"></i>
              <div>
                <h5 className="mb-1 text-white">Email Support</h5>
                <p className="mb-0 fw-semibold">salonhub.business@gmail.com</p>
                <small>
                  For bookings, customer support, and general inquiries
                </small>
              </div>
            </div>

            <div className="d-flex align-items-start">
              <i className="bi bi-telephone-fill fs-3 me-3"></i>
              <div>
                <h5 className="mb-1 text-white">Phone Support</h5>
                <p className="mb-0 fw-semibold">+92-3012345678</p>
                <small>Available for urgent salon booking assistance</small>
              </div>
            </div>
          </div>

          {/* ===== Right Form Section ===== */}
          <div className="col-md-7 bg-white p-5">
            <h3 className="fw-bold mb-3 text-dark">
              Send us a Message - We're Here to Help
            </h3>
            <p className="text-muted mb-4">
              Have questions about <strong>salon bookings</strong>,{" "}
              <strong>beauty services</strong>, or need{" "}
              <strong>technical support</strong>? Fill out the form below and
              our team will respond promptly.
            </p>

            <form>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="name" className="form-label fw-semibold">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    className="form-control rounded-4"
                    id="name"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    className="form-control rounded-4"
                    id="email"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="message" className="form-label fw-semibold">
                  How Can We Help You? *
                </label>
                <textarea
                  className="form-control rounded-4"
                  id="message"
                  rows="5"
                  placeholder="Please describe your inquiry about salon bookings, beauty services, technical issues, or partnership opportunities..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-primary rounded-4 px-4 py-2"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
