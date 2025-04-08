function Header() {
  return (
    <div
      className="p-4 d-flex align-items-center justify-content-between"
      style={{
        backgroundColor: "#A26BE0", // match SearchResult header
        color: "#ffffff",           // white text for contrast
        width: "100%",
      }}
    >
      <span className="material-symbols-outlined fs-2">menu</span>

      <h1 className="fw-light fs-4 text-center flex-grow-1 m-0">
        INGREDIENT ANALYZER
      </h1>

      <span className="material-symbols-outlined fs-2">search</span>
    </div>
  );
}

export default Header;
