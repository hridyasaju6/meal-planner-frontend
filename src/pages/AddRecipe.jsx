import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaArrowLeft } from "react-icons/fa";


function AddRecipe() {
  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [image, setImage] = useState("");
  const [instructions, setInstructions] = useState("");
  const [calories, setCalories] = useState("");
  const [benefits, setBenefits] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newRecipe = {
      id: Date.now(),
      name,
      image: image
        ? image
        : `https://source.unsplash.com/400x300/?${name},food`,
      ingredients: ingredients.split(","),
      instructions,
      calories,
      benefits
    };

    axios.post("https://meal-planner-server-2r9r.onrender.com/recipes", newRecipe)
      .then(() => {
        alert("Recipe Added ✅");
        navigate("/recipes");
      });
  };

  return (
    <>
     

   <div className="container mt-5 pt-5">

  {/* 🔙 BACK BUTTON */}
  <button
    className="btn btn-light mb-3"
    onClick={() => navigate(-1)}
    style={{ borderRadius: "20px" , marginTop: "-70px"}}
  >
    <FaArrowLeft /> Back
  </button>

  <h2>Add Recipe</h2>

        <form onSubmit={handleSubmit}>

          <input className="form-control mb-2" placeholder="Name"
            onChange={(e) => setName(e.target.value)} required />

          <input className="form-control mb-2" placeholder="Ingredients (comma separated)"
            onChange={(e) => setIngredients(e.target.value)} required />

          <input className="form-control mb-2" placeholder="Image URL (optional)"
            onChange={(e) => setImage(e.target.value)} />

          <textarea className="form-control mb-2" placeholder="Instructions"
            onChange={(e) => setInstructions(e.target.value)} />

          <input className="form-control mb-2" placeholder="Calories"
            onChange={(e) => setCalories(e.target.value)} />

          <input className="form-control mb-2" placeholder="Benefits"
            onChange={(e) => setBenefits(e.target.value)} />

          <button className="btn btn-success">Save</button>
        </form>
      </div>

      
    </>
  );
}

export default AddRecipe;