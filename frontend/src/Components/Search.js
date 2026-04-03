import React, { useState } from "react";
import axios from "axios";
import "../Components/Search.css";

const Search = () => {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const search = async () => {
    setError("");
    setSearched(true);
    console.log("Search clicked");

    if (!q && !category && !minPrice && !maxPrice) {
      alert("Please enter at least one filter");
      return;
    }

    if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
      setError("Min price cannot be greater than Max price");
      alert("Invalid price range!");
      return;
    }

    try {
      console.log("Calling API...");
      const res = await axios.get("https://inventory-supply-project.onrender.com/search", {
        params: { q, category, minPrice, maxPrice },
      });
      if (res.data.length === 0) {
        alert("No matching results found");
      }

      setResults(res.data);
      console.log("Response:", res.data);
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
      alert("Server error!");
    }
  };

  return (
    <div className="search-container">
      <div className="filters">
        <input
          className="input-field"
          placeholder="Search product..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        <select
          className="input-field"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
          <option value="Clothing">Clothing</option>
          <option value="Hardware">Hardware</option>
        </select>

        <input
          className="input-field"
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />

        <input
          className="input-field"
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />

        <button className="search-btn" onClick={search}>
          Search
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {searched && results.length === 0 ? (
        <p>No results found</p>
      ) : (
        results.length > 0 && (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {results.map((item) => (
                  <tr key={item._id}>
                    <td>{item.product_name}</td>
                    <td>{item.category}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
};

export default Search;
