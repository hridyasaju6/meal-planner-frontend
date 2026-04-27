import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { AppContext } from "../context/AppContent";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa"; 

function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const { selectedRecipes, setSelectedRecipes } = useContext(AppContext);

  const [currentPage, setCurrentPage] = useState(1);
  const recipesPerPage = 20;

  // SEARCH STATE
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    axios.get("https://meal-planner-server-2r9r.onrender.com/recipes")
      .then(res => {
        // ✅ Ensure it's always an array
        if (Array.isArray(res.data)) {
          setRecipes(res.data);
        } else {
          console.error("Data is not array:", res.data);
          setRecipes([]);
        }
      })
      .catch(err => {
        console.error("API Error:", err);
        setRecipes([]);
      });
  }, []);

  // ✅ SAFE FILTER (no crash)
  const filteredRecipes = Array.isArray(recipes)
    ? recipes.filter(r =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  // PAGINATION
  const indexOfLast = currentPage * recipesPerPage;
  const indexOfFirst = indexOfLast - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

  const toggleRecipe = (recipe) => {
    const exists = selectedRecipes.find(r => r.id === recipe.id);

    if (exists) {
      setSelectedRecipes(selectedRecipes.filter(r => r.id !== recipe.id));
    } else {
      setSelectedRecipes([...selectedRecipes, recipe]);
    }
  };

  const isAdded = (id) => {
    return selectedRecipes.some(r => r.id === id);
  };

  return (
    <div className="container mt-5 pt-5">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-start mb-4">

        <h2>Recipes</h2>

        {/* RIGHT SIDE */}
        <div className="d-flex flex-column align-items-end" style={{ marginTop: "-40px" }}>

          {/* SEARCH */}
          <div style={{ position: "relative", width: "350px" }}>

            <FaSearch
              style={{
                position: "absolute",
                top: "50%",
                left: "10px",
                transform: "translateY(-50%)",
                color: "#888"
              }}
            />

            <input
              type="text"
              placeholder="Search recipes..."
              className="form-control ps-5"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />

            {/* SUGGESTIONS */}
            {searchTerm && (
              <div
                className="bg-white shadow"
                style={{
                  position: "absolute",
                  width: "100%",
                  zIndex: 10,
                  maxHeight: "200px",
                  overflowY: "auto"
                }}
              >
                {filteredRecipes.slice(0, 5).map(item => (
                  <div
                    key={item.id}
                    className="p-2 border-bottom"
                    style={{ cursor: "pointer" }}
                    onClick={() => setSearchTerm(item.name)}
                  >
                    {item.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          <br />

          {/* BUTTON */}
          <button
            onClick={() => navigate("/add-recipe")}
            className="btn mt-2"
            style={{ backgroundColor: "#FF8F00" }}
          >
            <b>+ Add Recipe</b>
          </button>

        </div>
      </div>

      {/* CARDS */}
      <div className="row">
        {currentRecipes.map(r => (
          <div className="col-md-3 mb-4" key={r.id}>
            <div className="card p-3 shadow h-100">

              <img
                src={r.image && r.image.trim() !== "" ? r.image : "/default.png"}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/default.png";
                }}
                className="card-img-top"
                style={{ height: "220px", objectFit: "cover" }}
                alt={r.name}
              />

              <h5 className="mt-3 text-center">{r.name}</h5>

              <div className="d-flex justify-content-between gap-2 mt-3">

                <button
                  className="btn w-50"
                  style={{ backgroundColor: "#08CB00", color: "#fff" }}
                  onClick={() => navigate(`/recipe/${r.id}`)}
                >
                  View
                </button>

                <button
                  className={`btn w-50 ${isAdded(r.id) ? "btn-danger" : "btn-success"}`}
                  onClick={() => toggleRecipe(r)}
                >
                  {isAdded(r.id) ? "Remove" : "Add"}
                </button>

              </div>

            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="d-flex justify-content-center align-items-center mt-4 gap-3">

        <button
          className="btn text-light"
          style={{ backgroundColor: "#CE2626" }}
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>

        <span>
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          className="btn text-light"
          style={{ backgroundColor: "#CE2626" }}
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>

      </div>
<br />
    </div>
  );
}

export default Recipes;