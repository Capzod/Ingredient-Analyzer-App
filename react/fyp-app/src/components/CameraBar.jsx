import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function CameraBar() {
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false); // 👈 loading state
  const navigate = useNavigate();

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append("file", file);

      setIsLoading(true); // 👈 start loading

      try {
        const response = await api.post("/data_retrieval", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        console.log("Fetched records:", response.data);
        navigate("/results", { state: { records: response.data, fromCamera: true } });

      } catch (error) {
        console.error("Error fetching ingredient data:", error);
        setErrorMessage("Failed to fetch data. Please try again.");
      } finally {
        setIsLoading(false); // 👈 end loading
      }
    }
  };

  return (
    <div className="d-flex justify-content-center position-relative" style={{ width: "85%", maxWidth: "600px" }}>
      <div className="w-100">
        <input
          type="file"
          accept="image/*"
          capture="environment"
          id="cameraInput"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />

        <button
          className="fw-bold py-2 w-100 rounded shadow-sm border-0"
          style={{
            fontSize: "1.1rem",
            backgroundColor: "#CBA6F7", // 20% theme color
            color: "#ffffff",
          }}
          onClick={() => document.getElementById("cameraInput").click()}
          disabled={isLoading}
        >
          <i className="bi bi-camera-fill me-2"></i> {isLoading ? "LOADING..." : "USE CAMERA"}
        </button>

        {errorMessage && (
          <div className="mt-3 p-3 border rounded w-100" style={{ backgroundColor: "#EAD7FA" }}>
            <h5 className="text-danger">Error:</h5>
            <p>{errorMessage}</p>
          </div>
        )}
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
             style={{ backgroundColor: "rgba(242, 235, 251, 0.8)", borderRadius: "0.5rem" }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default CameraBar;
