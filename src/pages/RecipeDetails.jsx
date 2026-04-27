import { useParams , useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState, useContext } from "react";
import { AppContext } from "../context/AppContent";
import { FaArrowLeft } from "react-icons/fa";

function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const { selectedRecipes, setSelectedRecipes } = useContext(AppContext);
const navigate = useNavigate();
  useEffect(() => {
    axios.get(`https://meal-planner-server-2r9r.onrender.com/recipes/${id}`)
      .then(res => setRecipe(res.data));
  }, [id]);

  if (!recipe) return <p>Loading...</p>;

  const addToGrocery = () => {
    const exists = selectedRecipes.find(r => r.id === recipe.id);

    if (!exists) {
      setSelectedRecipes([...selectedRecipes, recipe]);
      alert("Added to Grocery ✅");
    }
  };

  return (
    <div className="container mt-5 pt-5">
       <button
    className="btn btn-light mb-3"
    onClick={() => navigate(-1)}
    style={{ borderRadius: "20px", marginTop: "-70px"  }}
  >
    <FaArrowLeft /> Back
  </button>
      <div className="row">

        <div className="col-md-6">
          <img
  src={recipe.image}
  className="img-fluid"
  style={{
    width: "570px",
    height: "550px",
    objectFit: "cover",
    
  }}
/>
        </div>

        <div className="col-md-6">
          <h2>{recipe.name}</h2>

          <p><strong>Calories:</strong> {recipe.calories}</p>
          <p><strong>Benefits:</strong> {recipe.benefits}</p>

          <h5>Ingredients</h5>
          <ul>
            {recipe.ingredients.map((i, index) => <li key={index}>{i}</li>)}
          </ul>

          <h5>Instructions</h5>
          <p>{recipe.instructions}</p>

          <button className="btn btn-success" onClick={addToGrocery}>
            Add to Grocery
          </button>
        </div>

      </div> <br />
    </div>
    
  );
}

export default RecipeDetails;