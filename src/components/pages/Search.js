import React from "react";
import "../../App.css";
import SearchBar from "../SearchBar";
 
function Search() {
  return (
    <div className="center-page">
        <div className="center-stack">
            <h1 className="page-title">Find your next home</h1>
            <SearchBar placeholder="Search listings…" />
        </div>
    </div>
  );
}

export default Search;