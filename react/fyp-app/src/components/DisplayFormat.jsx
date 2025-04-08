import { useState } from "react";
import { useSwipeable } from "react-swipeable";
import { useLocation } from "react-router-dom";

function DisplayFormat() {
  const location = useLocation();
  const {
    records = [],
    query = "",
    similarSearch = false,
    fromCamera = false, // ✅ detect if user came from camera
  } = location.state || {};

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [infoPage, setInfoPage] = useState(0);

  const handleClick = (index) => {
    setSelectedIndex((prevIndex) => (prevIndex === index ? null : index));
    setInfoPage(0);
  };

  const handlePrev = () => setInfoPage((prev) => (prev === 0 ? 2 : prev - 1));
  const handleNext = () => setInfoPage((prev) => (prev === 2 ? 0 : prev + 1));

  const getPageTitle = (pageIndex) => ["FUNCTION", "SIDE EFFECTS", "SKIN TYPE"][pageIndex];
  const getPageContent = (record, pageIndex) => [record.function, record.side_effects, record.skin_type][pageIndex];

  const swipeHandlers = useSwipeable({
    onSwipedLeft: handleNext,
    onSwipedRight: handlePrev,
    preventDefaultTouchmoveEvent: true,
    trackMouse: false,
  });

  const cardStyle = { backgroundColor: "#EAD7FA", color: "#212529" };
  const sortedRecords = [...records].sort((a, b) => a.name.localeCompare(b.name));

  const exactMatches = sortedRecords.filter(
    (record) => record.name.toLowerCase() === query?.toLowerCase()
  );
  const similarMatches = sortedRecords.filter(
    (record) => record.name.toLowerCase() !== query?.toLowerCase()
  );

  const displayRecords = similarSearch
    ? similarMatches
    : exactMatches.length > 0
    ? exactMatches
    : similarMatches;

  return (
    <div
      className="d-flex flex-column align-items-center"
      style={{ backgroundColor: "#F2EBFB", minHeight: "100vh", paddingTop: "1rem", paddingBottom: "1rem" }}
    >
      <div className="text-center w-100 px-3 mb-3">
        {records.length === 0 ? (
          <p className="text-danger fw-bold" style={{ fontSize: "1rem" }}>
            No ingredients found.
          </p>
        ) : fromCamera ? (
          <p className="text-secondary fw-semibold" style={{ fontSize: "1rem" }}>
            Here are the ingredients detected from the image you provided:
          </p>
        ) : similarSearch && exactMatches.length === 0 ? (
          <p className="text-danger fw-bold" style={{ fontSize: "1rem" }}>
            No exact match found. Showing similar ingredients:
          </p>
        ) : records.length > 1 ? (
          <p className="text-secondary fw-semibold" style={{ fontSize: "1rem" }}>
            Showing details of the selected ingredients:
          </p>
        ) : (
          <p className="text-secondary fw-normal" style={{ fontSize: "1rem" }}>
            Showing details of the selected ingredient:
          </p>
        )}
      </div>

      {displayRecords.map((record, index) => (
        <div key={index} className="justify-content-center mb-2" style={{ width: "80%", maxWidth: "600px" }}>
          <div className="position-relative">
            <button
              className="fw-bold py-2 w-100 rounded shadow-lg text-center border-0"
              style={{
                fontSize: "1.0rem",
                whiteSpace: "normal",
                wordBreak: "break-word",
                backgroundColor: "#CBA6F7",
                color: "#ffffff",
              }}
              onClick={() => handleClick(index)}
            >
              {record.name || "Unnamed Ingredient"}
              <span
                style={{
                  position: "absolute",
                  right: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: "1.2rem",
                  color: "white",
                  pointerEvents: "none",
                }}
              >
                ⌵
              </span>
            </button>
          </div>

          {selectedIndex === index && (
            <div className="border rounded p-3 shadow-sm mt-1" style={cardStyle} {...swipeHandlers}>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <button className="border-0 bg-transparent fs-4 fw-bold" onClick={handlePrev} style={{ color: cardStyle.color, cursor: "pointer" }}>
                  ←
                </button>
                <h6 className="mb-0 fw-bold text-uppercase" style={{ color: cardStyle.color, fontSize: "0.9rem" }}>
                  {getPageTitle(infoPage)}
                </h6>
                <button className="border-0 bg-transparent fs-4 fw-bold" onClick={handleNext} style={{ color: cardStyle.color, cursor: "pointer" }}>
                  →
                </button>
              </div>
              <p className="mb-0" style={{ color: cardStyle.color }}>
                {getPageContent(record, infoPage)}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default DisplayFormat;
