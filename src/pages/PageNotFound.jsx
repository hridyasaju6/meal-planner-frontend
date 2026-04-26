import React from "react";
import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <div className="bg-container">
      <div className="center-box">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you're looking for doesn't exist.</p>

        <Link to="/" className="btn-home">
          Go Home
        </Link>
      </div>
    </div>
  );
}

export default PageNotFound;