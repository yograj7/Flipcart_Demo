import { useState, createContext } from "react";
import { ShoppingProducts } from "./shoppingProducts";

export let SearchContext = createContext(null);

export function ShoppingIndex() {
  const [categoryName, setcategoryName] = useState("all");
  const [textcategory, settextcategory] = useState("");

  function handlesearchChange(e) {
    settextcategory(e.target.value);
  }

  function handleSearchClick() {
    setcategoryName(textcategory.trim() === "" ? "all" : textcategory);
  }

  return (
    <>
      <div className="gap-5 mx-4 d-flex m-3 border-1 border p-4 justify-content-between align-items-center">
        <div className="fw-bold">
          <span className="fw-bold fs-3 bi bi-bag"> Shopping</span>
        </div>

        <div className="w-50 input-group">
          <input
            onChange={handlesearchChange}
            value={textcategory}
            className="form-control"
            type="text"
            placeholder="eg. products fashion"
          />
          <button
            onClick={handleSearchClick}
            className="bi bi-search btn btn-warning"
          ></button>
        </div>

        <div>
          <button className="btn btn-warning position-relative bi bi-cart4">
            <span className="badge rounded-circle bg-danger position-absolute top-0 start-100 translate-middle">
              0
            </span>
          </button>
        </div>
      </div>

      <SearchContext.Provider value={categoryName}>
        <ShoppingProducts />
      </SearchContext.Provider>
    </>
  );
}
