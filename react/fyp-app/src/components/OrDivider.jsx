function OrDivider() {
    return (
      <div
        className="d-flex align-items-center justify-content-center mt-3"
        style={{
          width: "75%",
          maxWidth: "600px",
          textTransform: "uppercase",
          fontWeight: "bold",
          color: "#6c757d",
        }}
      >
        <div
          style={{
            flex: 1,
            height: "1px",
            background: "#CBA6F7", // matching medium lavender
            marginRight: "10px",
          }}
        />
        <span>or</span>
        <div
          style={{
            flex: 1,
            height: "1px",
            background: "#CBA6F7",
            marginLeft: "10px",
          }}
        />
      </div>
    );
  }
  
  export default OrDivider;
  