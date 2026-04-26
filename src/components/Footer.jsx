import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaWhatsapp, FaInstagram } from "react-icons/fa";
import { FaEnvelope, FaPhone } from "react-icons/fa6";

function Footer() {
  return (
    <footer
      className="pt-5 pb-4 mt-5"
      style={{
        background: "linear-gradient(to right, #f8d7da, #f3c1c6)",
        color: "#1B0C0C"
      }}
    >
      <div className="container">
        <div className="row text-md-start justify-content-between">

          {/* DESCRIPTION */}
          <div className="col-md-4 col-lg-3 mt-3">
            <div className="d-flex align-items-center mb-3">
              <img
                src="/logo.png"
                alt="Meal Planner Logo"
                style={{
                  width: "35px",
                  height: "35px",
                  marginRight: "10px",
                  objectFit: "contain"
                }}
              />
              <h4 className="fw-bold m-0">Meal Planner</h4>
            </div>

            <p style={{ fontSize: "14px" }}>
              Meal Planner is a smart and intuitive platform designed to simplify
              your daily food decisions while promoting a healthier lifestyle.
              Explore recipes, plan meals, and generate grocery lists effortlessly.
            </p>
          </div>

          {/* LINKS */}
          <div className="col-md-2 col-lg-2 mt-3">
            <h5 className="fw-bold mb-3">Links</h5>

            <p>
              <Link to="/" style={{ color: "#1B0C0C", textDecoration: "none" }}>
                Home
              </Link>
            </p>

            <p>
              <Link to="/recipes" style={{ color: "#1B0C0C", textDecoration: "none" }}>
                Recipes
              </Link>
            </p>

            <p>
              <Link to="/grocery" style={{ color: "#1B0C0C", textDecoration: "none" }}>
                Grocery
              </Link>
            </p>

            <p>
              <Link to="/about" style={{ color: "#1B0C0C", textDecoration: "none" }}>
                About
              </Link>
            </p>
          </div>

          {/* FEATURES */}
          <div className="col-md-2 col-lg-2 mt-3">
            <h5 className="fw-bold mb-3">Features</h5>
            <p>Meal Planning</p>
            <p>Grocery Lists</p>
            <p>Healthy Recipes</p>
            <p>Save Time</p>
          </div>

          {/* CONTACT */}
          <div className="col-md-4 col-lg-3 mt-3">
            <h5 className="fw-bold mb-3">Contact</h5>

            {/* EMAIL INPUT */}
            <div className="d-flex mb-3">
              <input
                type="email"
                placeholder="Email here..."
                className="form-control me-2"
                style={{ color: "#1B0C0C" }}
              />
              <button className="btn btn-dark">→</button>
            </div>

            {/* SOCIAL ICONS */}
            <div
              className="d-flex gap-4 fs-5 mt-2"
              style={{ color: "#1B0C0C" }}
            >
              <FaFacebookF style={{ cursor: "pointer" }} />
              <FaTwitter style={{ cursor: "pointer" }} />
              <FaWhatsapp style={{ cursor: "pointer" }} />
              <FaInstagram style={{ cursor: "pointer" }} />
              <FaEnvelope style={{ cursor: "pointer" }} />
              <FaPhone style={{ cursor: "pointer" }} />
            </div>
          </div>

        </div>

        {/* DIVIDER */}
        <hr className="my-4" />

        {/* BOTTOM */}
        <div className="text-center">
          <p className="mb-0">
            © 2026 Meal Planner | Made with ❤️ using React
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;