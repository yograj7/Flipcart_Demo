import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { SearchContext } from "./shopping-index";

export function ShoppingProducts(props) {
  const [dataObj, setDataObj] = useState({ products: [] });

  const context = useContext(SearchContext);

  function LoadProducts() {
    const query = context ? context.trim().toLowerCase() : "all";

    if (query === "all" || query === "") {
      axios.get("https://dummyjson.com/products").then((response) => {
        setDataObj(response.data);
      });
    } else {
      axios.get(`https://dummyjson.com/products/category/${query}`)
        .then((response) => {
          setDataObj(response.data);
        });
    }
  }

  useEffect(() => {
    LoadProducts();
  }, [context]);

  return (
    <div className="mt-4 p-4 d-flex flex-wrap justify-content-between align-items-baseline overflow-auto" style={{ height: "600px" }}>
      {dataObj.products.length === 0 ? (
        <p className="text-muted">No products found for "{context}".</p>
      ) : (
        dataObj.products.map((product) => (
          <div key={product.id} className="card m-2 p-2 " style={{ width: "200px" }} >
            <img className="card-img-top" src={product.thumbnail} alt={product.title} height="100" style={{ objectFit: "cover" }}/>
            <div className="card-header">
              {product.category.toUpperCase()}
            </div>
            <div className="card-body">
              <h6 className="card-title text-truncate">{product.title}</h6>
              <p className="mb-0 fw-bold">₹ {product.price}</p>
            </div>
            <div className="card-footer">
              <button className="btn btn-warning w-100 bi bi-cart3" onClick={()=>props.addCartItem(product)}> Add to Cart </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
