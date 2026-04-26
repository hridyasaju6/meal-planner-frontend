import { Link } from "react-router-dom";
import { useState } from "react";
import { FaBars } from "react-icons/fa";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ✅ NAVBAR */}
      <nav
        className="navbar py-3"
        style={{ backgroundColor: "#feeff0" }}
      >
        <div className="container d-flex justify-content-between align-items-center">

          {/* ✅ LOGO */}
          <Link to="/" className="d-flex align-items-center text-decoration-none">
            <img
              src="/logo.png"
              alt="logo"
              style={{ width: "40px", marginRight: "3px" }}
            />
            <h4
              className="fw-bold m-0"
              style={{ color: "#2e7d32", whiteSpace: "nowrap" }}
            >
              Meal Planner
            </h4>
          </Link>

          {/* ✅ DESKTOP MENU */}
          <div className="d-none d-lg-flex align-items-center">
            <Link to="/" className="nav-link mx-2 text-success fw-semibold" style={{fontSize: "18px"}}>Home</Link>
            <Link to="/recipes" className="nav-link mx-2 text-success fw-semibold"  style={{fontSize: "18px"}}>Recipes</Link>
            <Link to="/grocery" className="nav-link mx-2 text-success fw-semibold"  style={{fontSize: "18px"}}>Grocery</Link>
            <Link to="/about" className="nav-link mx-2 text-success fw-semibold"  style={{fontSize: "18px"}}>About</Link>
          </div>

          {/* ✅ HAMBURGER (ONLY MOBILE) */}
          <button
            className="btn d-lg-none"
            onClick={() => setOpen(!open)}
          >
            <FaBars size={22} color="#2e7d32" />
          </button>

        </div>
      </nav>

      {/* ✅ DROPDOWN BELOW NAVBAR (IMPORTANT: OUTSIDE NAV) */}
      {open && (
        <div
          className="d-lg-none"
          style={{
            background: "#ffffff",
            width: "100%",
            borderTop: "1px solid #ddd"
          }}
        >
          <div className="container py-3">

            <Link to="/" className="nav-link text-success fw-semibold">Home</Link>
            <Link to="/recipes" className="nav-link text-success fw-semibold">Recipes</Link>
            <Link to="/grocery" className="nav-link text-success fw-semibold">Grocery</Link>
            <Link to="/about" className="nav-link text-success fw-semibold">About</Link>

          </div>
        </div>
      )}
    </>
  );
}

export default Header;