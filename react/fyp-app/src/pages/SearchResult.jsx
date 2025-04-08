import DisplayFormat from "../components/DisplayFormat";

function SearchResult() {
  return (
    <div className="d-flex flex-column align-items-center" style={{ backgroundColor: "#FFFFFF", minHeight: "100vh" }}>
      <div className="p-4 text-white d-flex align-items-center justify-content-between w-100" style={{ backgroundColor: "#A26BE0" }}>
        <h1 className="fw-light fs-4 text-center flex-grow-1 m-0">
          📋 SEARCH RESULTS
        </h1>
      </div>
      {DisplayFormat()}
    </div>
  );
}

export default SearchResult;
