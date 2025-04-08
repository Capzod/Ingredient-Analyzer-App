import React, { useEffect, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const IngredientViewer = () => {
  const [ingredients, setIngredients] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("/ingredient.json")
      .then((res) => res.json())
      .then((data) => {
        console.log("Loaded data:", data); // <-- ADD THIS
        setIngredients(data);
      })
      .catch((err) => console.error("Error loading ingredients:", err));
  }, []);
  

  return (
    <div className="container my-4">
      <h2 className="mb-4">Ingredients</h2>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {ingredients.map((ingredient) => (
          <button
            key={ingredient.id}
            className="btn btn-primary me-2 mb-2"
            onClick={() => setSelected(ingredient)}
          >
            {ingredient.ingredient_name}
          </button>
        ))}
      </div>

      {selected && (
        <div className="row">
          <DetailBox title="Function" content={selected.function} />
          <DetailBox title="Side Effects" content={selected.side_effects} />
          <DetailBox title="Skin Type" content={selected.skin_type} />
        </div>
      )}
    </div>
  );
};

const DetailBox = ({ title, content }) => (
  <div className="col-md-4 mb-3">
    <div className="card h-100">
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{content}</p>
      </div>
    </div>
  </div>
);

export default IngredientViewer;
