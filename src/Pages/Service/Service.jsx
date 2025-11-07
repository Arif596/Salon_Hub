import React from "react";
import "./Service.css";
import newservices from "../../Constants/Service.json";
import { FAQs } from "../../Constants/HomeData";
function Service() {
  const services = [
    { name: "Hair & Cutting", icon: "bi-scissors" },
    { name: "Makeup", icon: "bi-brush" },
    { name: "Facial & Skincare", icon: "bi-droplet-half" },
    { name: "Massage", icon: "bi-flower3" },
    { name: "Nail Art", icon: "bi-hand-thumbs-up" },
    { name: "Hair Coloring", icon: "bi-palette" },
    { name: "Beard Grooming", icon: "bi-person-lines-fill" },
    { name: "Spa Treatments", icon: "bi-water" },
    { name: "Waxing", icon: "bi-lightning-charge" },
    { name: "Eyebrow Shaping", icon: "bi-eyeglasses" },
    { name: "Bridal Makeup", icon: "bi-heart" },
    { name: "Hair Styling", icon: "bi-wind" },
  ];
  const exploreServices = [
    { name: "Hair Services", count: "6+ services" },
    { name: "Skin & Facial", count: "3+ services" },
    { name: "Beard & Grooming", count: "4+ services" },
    { name: "Spa & Massage", count: "2+ services" },
  ];

  return (
    <>
      {/* ===== Header Section ===== */}
      <section className="container mt-4">
        <h2 className="text-center fw-bold text-primary mb-2">
          Professional Salon Services in Pakistan
        </h2>
        <p className="text-center text-muted">
          Discover top salon and beauty services with <strong>SalonHub</strong>.
          From stylish haircuts to relaxing massages, <br />
          book your appointment online and enjoy premium beauty care by experts!
        </p>
      </section>

      {/* ===== Popular Services Section ===== */}
      <section className="container py-5 mt-3 shadow-sm rounded-4 bg-white">
        <h3 className="text-center fw-semibold text-dark mb-4">
          Most Popular Salon Services
        </h3>

        <div className="row g-4 justify-content-center">
          {services.map((service, index) => (
            <div className="col-lg-2 col-md-3 col-sm-4 col-6" key={index}>
              <div className="service-card card text-center border-0 shadow-sm rounded-4">
                <div className="card-body py-4">
                  <i
                    className={`${service.icon} service-icon text-primary mb-3`}
                  ></i>
                  <h6 className="card-title fw-semibold text-secondary mb-0">
                    {service.name}
                  </h6>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Explore Section ===== */}
      <section className="container py-5 mt-4 shadow-sm rounded-4 bg-white">
        <h3 className="text-center fw-semibold text-dark mb-4">
          Explore Our Beauty Services
        </h3>

        <div className="row g-4 justify-content-center">
          {exploreServices.map((item, index) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={index}>
              <div className="explore-card text-center p-4 rounded-4 border-0 shadow-sm">
                <h5 className="fw-semibold text-purple mb-2">{item.name}</h5>
                <p className="text-muted small mb-0">{item.count}</p>
              </div>
            </div>
          ))}
        </div>
        {/* Pic section */}
        <div className="row g-4 mt-3">
          {newservices.map((ser, index) => (
            <div className="col-lg-4 col-md-6 col-sm-12" key={index}>
              <div className="service-image-card card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                <div className="image-wrapper">
                  <img
                    src={ser.image}
                    alt={ser.title}
                    className="card-img-top"
                  />
                </div>
                <div className="card-body d-flex flex-column text-center p-4">
                  <h5 className="card-title fw-bold text-dark mb-2">
                    {ser.title}
                  </h5>
                  <p className="text-muted small flex-grow-1">
                    {ser.description}
                  </p>
                  <div className="mb-3">
                    {ser.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="badge bg-light text-primary border me-1 mb-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="btn btn-primary w-100 mt-auto rounded-3 fw-semibold">
                    {ser.buttonText}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* Contact Section */}
      <section className="container my-5 py-5  shadow rounded-4 text-center booking-section">
        <h2 className="fw-bold text-dark mb-3">
          Ready to Book Your Salon Service?
        </h2>
        <p className="text-secondary mb-4">
          Choose from 100+ professional beauty services and book your
          appointment in just 2 minutes.
        </p>

        <button className="appoint-button btn btn-lg px-4 py-2">
          <i className="bi bi-calendar-check  me-2"></i>
          Book Your Appointment
        </button>

        <div className="mt-4 booking-features">
          ✅ Certified Salons &nbsp;&nbsp; ✅ Best Price Guarantee &nbsp;&nbsp;
          ✅ Instant Confirmation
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
    </>
  );
}

export default Service;
