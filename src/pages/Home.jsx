import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundImage: "url('/bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        alignItems: "center"
      }}
    >
      <div className="container">

        <div className="row align-items-center">

          {/* LEFT CONTENT */}
          <div className="col-lg-6 col-md-8 col-12">

            <h1 className="fw-bold display-5">
              Plan Your Meals,<br />
              Generate Groceries,<br />
              <span style={{ color: "green" }}>Live Healthy</span>
            </h1>

            <p
              style={{
                color: "#333",
                fontFamily: "Times New Roman",
                fontSize: "18px"
              }}
              className="mt-3"
            >
              Meal Planner helps you plan delicious meals, automatically <br />
              generate grocery lists, and maintain a healthy lifestyle
              with ease.
            </p>

            <button
              className="btn mt-3 px-4 py-2 text-light"
              style={{
                backgroundColor: "#FF0000",
                borderRadius: "8px"
              }}
              onClick={() => navigate("/recipes")}
            >
              Start Planning →
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Home;