import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api";
import ingredientList from "./ingredientList";

function SearchBar({ searchFocused, setSearchFocused }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const navigate = useNavigate();

  const handleFocus = () => setSearchFocused(true);

  const handleCancel = () => {
    setSearchFocused(false);
    setQuery("");
    setSuggestions([]);
    setSelectedIngredients([]);
  };

  const handleChange = (e) => {
    const value = e.target.value.toLowerCase();
    setQuery(value);

    if (value.trim()) {
      const filtered = ingredientList
        .filter((item) => item.toLowerCase().includes(value))
        .slice(0, 6);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const fetchAndNavigate = async (ingredientNames, isSimilarSearch = false) => {
    if (ingredientNames.length === 0) return;

    try {
      const params = new URLSearchParams(
        ingredientNames.map((name) => ["ingredient_names", name])
      );
      const response = await api.get("/ingredients/", { params });

      navigate("/results", {
        state: {
          records: response.data,
          query: ingredientNames.join(", "),
          suggestionFallback: ingredientNames,
          similarSearch: isSimilarSearch,
        },
      });

      // Reset search bar
      setQuery("");
      setSuggestions([]);
      setSelectedIngredients([]);
      setSearchFocused(false);
    } catch (error) {
      console.error("Error fetching ingredients:", error);
    }
  };

  const handleSuggestionClick = (ingredientName) => {
    if (!selectedIngredients.includes(ingredientName)) {
      const updatedSelections = [...selectedIngredients, ingredientName];
      setSelectedIngredients(updatedSelections);
    }
    setQuery("");
    setSuggestions([]);
  };

  const handleEnterKey = async () => {
    const trimmed = query.trim();
    if (trimmed) {
      const lowerQuery = trimmed.toLowerCase();
      const similarMatches = ingredientList.filter((item) =>
        item.toLowerCase().includes(lowerQuery)
      );

      if (similarMatches.length > 0) {
        await fetchAndNavigate(similarMatches, true);
      }
    } else if (selectedIngredients.length > 0) {
      await fetchAndNavigate(selectedIngredients, false);
    }
  };

  const handleSearchIconClick = () => {
    if (query.trim()) {
      handleEnterKey();
    } else if (selectedIngredients.length > 0) {
      fetchAndNavigate(selectedIngredients);
    }
  };

  return (
    <div
      className={`position-${searchFocused ? "fixed" : "relative"} top-0 start-0 end-0`}
      style={{
        zIndex: 1050,
        backgroundColor: searchFocused ? "#A26BE0" : "transparent",
        padding: searchFocused ? "1rem 1rem 2rem 1rem" : "0",
        transition: "all 0.3s ease-in-out",
      }}
    >
      <div className="d-flex justify-content-center">
        <div
          className="input-group shadow-sm rounded"
          style={{
            backgroundColor: "#fff",
            border: "2px solid #EAD7FA",
            width: searchFocused ? "100%" : "85%",
            maxWidth: searchFocused ? "700px" : "400px",
            transition: "all 0.3s ease-in-out",
          }}
        >
          <input
            type="text"
            className="form-control border-0 shadow-none"
            placeholder="Search for ingredients..."
            onFocus={handleFocus}
            onChange={handleChange}
            value={query}
            autoFocus={searchFocused}
            style={{ fontSize: "1rem", padding: "0.7rem 1rem" }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleEnterKey();
              }
            }}
          />
          {searchFocused ? (
            <button
              className="btn"
              style={{ color: "#CBA6F7", fontWeight: "bold", background: "transparent" }}
              onClick={handleCancel}
            >
              Cancel
            </button>
          ) : (
            <span
              className="input-group-text bg-white border-0"
              style={{ cursor: "pointer" }}
              onClick={handleSearchIconClick}
            >
              <i className="bi bi-search"></i>
            </span>
          )}
        </div>
      </div>

      {searchFocused && selectedIngredients.length > 0 && (
        <div className="d-flex justify-content-center mt-2">
          <div
            className="d-flex justify-content-start flex-wrap w-100"
            style={{ maxWidth: "700px", padding: "0 1rem" }}
          >
            {selectedIngredients.map((item, idx) => (
              <span
                key={idx}
                className="badge rounded-pill me-2 mb-2 d-flex align-items-center"
                style={{ backgroundColor: "#EAD7FA", color: "#6C3483", fontSize: "0.85rem" }}
              >
                {item}
                <span
                  style={{ cursor: "pointer", marginLeft: "8px" }}
                  onClick={() => {
                    setSelectedIngredients(selectedIngredients.filter((_, i) => i !== idx));
                  }}
                >
                  ❌
                </span>
              </span>
            ))}
            <button
              className="btn btn-sm ms-auto"
              style={{
                backgroundColor: "#CBA6F7",
                color: "#fff",
                fontWeight: "bold",
                height: "32px",
              }}
              onClick={() => fetchAndNavigate(selectedIngredients)}
            >
              Search
            </button>
          </div>
        </div>
      )}

      {searchFocused && suggestions.length > 0 && (
        <div className="mt-2 d-flex justify-content-center">
          <ul
            className="list-group w-100"
            style={{ maxWidth: "700px", zIndex: 999, position: "relative" }}
          >
            {suggestions.map((item, index) => (
              <li
                key={index}
                className="list-group-item list-group-item-action"
                onClick={() => handleSuggestionClick(item)} 
                style={{ cursor: "pointer", backgroundColor: "#F2EBFB", borderColor: "#EAD7FA" }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default SearchBar;
