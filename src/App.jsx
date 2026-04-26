import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PageNotFound from "./pages/PageNotFound";import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import Grocery from "./pages/Grocery";
import About from "./pages/About";
import AddRecipe from "./pages/AddRecipe";
import RecipeDetails from "./pages/RecipeDetails";

function App() {
  return (
    <BrowserRouter>

      {/* ✅ MAIN LAYOUT WRAPPER */}
      <div className="d-flex flex-column min-vh-100">

        <Header />

        {/* ✅ CONTENT AREA (IMPORTANT) */}
        <div className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipes" element={<Recipes />} />
            <Route path="/grocery" element={<Grocery />} />
            <Route path="/about" element={<About />} />
            <Route path="/recipe/:id" element={<RecipeDetails />} />
            <Route path="/add-recipe" element={<AddRecipe />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </div>

        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;