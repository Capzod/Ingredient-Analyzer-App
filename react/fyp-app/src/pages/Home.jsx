import { useState } from "react";
import Header from "../components/Header";
import CameraBar from "../components/CameraBar";
import OrDivider from "../components/OrDivider";
import SearchBar from "../components/SearchBar";

function Home() {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <div className="bg-white text-secondary text-center vh-100 position-relative">
      {!searchFocused && <Header />}
      {!searchFocused && (
        <div className="d-flex flex-column align-items-center mt-5">
          <h1 className="fw-light text-dark fs-6 text-center">
            Take a picture on ingredient section of the product
          </h1>
          <CameraBar />
          <OrDivider />
        </div>
      )}
      <SearchBar
        searchFocused={searchFocused}
        setSearchFocused={setSearchFocused}
      />
    </div>
  );
}

export default Home;
