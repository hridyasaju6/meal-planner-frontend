import { useContext } from "react";
import { AppContext } from "../context/AppContent";
import { FaTrash, FaDownload } from "react-icons/fa";
import jsPDF from "jspdf";

function Grocery() {
  const { selectedRecipes, setSelectedRecipes } = useContext(AppContext);

  // ✅ Merge ingredients WITH QUANTITY
  const ingredientMap = {};

  selectedRecipes.forEach(recipe => {
    recipe.ingredients.forEach(item => {
      ingredientMap[item] = (ingredientMap[item] || 0) + 1;
    });
  });

  const mergedItems = Object.entries(ingredientMap);

  // ✅ Remove recipe
  const removeRecipe = (id) => {
    setSelectedRecipes(
      selectedRecipes.filter(r => r.id !== id)
    );
  };

  // ✅ PDF FUNCTION (UPDATED WITH QUANTITY)
  const downloadPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    let y = 20;

    const logo = new Image();
    logo.src = "/logo.png";

    const emptyImg = new Image();
    emptyImg.src = "/grocery.png";

    logo.onload = () => {
      doc.rect(8, 8, 195, 280);

      doc.addImage(logo, "PNG", 10, 10, 25, 25);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text("Grocery List", pageWidth / 2, 20, { align: "center" });

      const date = new Date().toLocaleDateString();
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(`Date: ${date}`, pageWidth - 10, 20, { align: "right" });

      y = 40;

      // ❌ EMPTY PDF
      if (mergedItems.length === 0) {
        emptyImg.onload = () => {
          doc.addImage(emptyImg, "PNG", 55, y, 100, 80);

          y += 100;

          doc.setFontSize(14);
          doc.setFont("helvetica", "bold");
          doc.text("Your grocery list is empty 🛒", pageWidth / 2, y, { align: "center" });

          y += 10;

          doc.setFontSize(11);
          doc.setFont("helvetica", "normal");
          doc.text("Start adding recipes to generate your list.", pageWidth / 2, y, { align: "center" });

          doc.save("Grocery_List.pdf");
        };
        return;
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);

      doc.text("No", 15, y);
      doc.text("Item", 30, y);
      doc.text("Qty", 160, y);

      y += 5;
      doc.line(10, y, 200, y);
      y += 8;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);

      // ✅ ITEMS WITH QUANTITY
      mergedItems.forEach(([item, qty], index) => {
        if (y > pageHeight - 20) {
          doc.addPage();
          doc.rect(8, 8, 195, 280);
          y = 20;
        }

        doc.text(`${index + 1}`, 15, y);

        const splitText = doc.splitTextToSize(item, 110);
        doc.text(splitText, 30, y);

        doc.text(`x${qty}`, 165, y);

        y += splitText.length * 7;
      });

      y += 10;

      doc.setFont("helvetica", "italic");
      doc.setFontSize(10);
      doc.text("Plan smart, Eat healthy with Meal Planner!", pageWidth / 2, y, { align: "center" });

      doc.save("Grocery_List.pdf");
    };
  };

  return (
    <div
      className="container pt-4"
      style={{
        minHeight: "70vh",
        backgroundImage: "url('/bg.jpg')",
        backgroundSize: "cover"
      }}
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Grocery List</h2>

        <button className="btn btn-success" onClick={downloadPDF}>
          <FaDownload /> Download
        </button>
      </div>

      {/* EMPTY STATE */}
      {mergedItems.length === 0 ? (
        <div className="text-center mt-5">
          <img
            src="/grocery.png"
            className="img-fluid mb-3"
            style={{ maxWidth: "400px" }}
            alt="empty"
          />

          <h4 className="fw-bold">Your grocery list is empty </h4>

          <p className="text-muted">
            Looks like you haven't added any recipes yet.
          </p>
        </div>
      ) : (
        <div>
          {/* RECIPES */}
          {selectedRecipes.map(recipe => (
            <div key={recipe.id} className="mb-4 shadow">

              <div className="d-flex justify-content-between bg-light p-2">
                <strong>{recipe.name}</strong>

                <FaTrash
                  style={{ cursor: "pointer" }}
                  onClick={() => removeRecipe(recipe.id)}
                />
              </div>

              {recipe.ingredients.map((item, i) => (
                <div key={i} className="border p-2 bg-white d-flex justify-content-between">
                  <span>{item}</span>
                  <span>x{ingredientMap[item]}</span>
                </div>
              ))}

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Grocery;