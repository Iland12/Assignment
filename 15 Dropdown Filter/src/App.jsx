import React, { Component } from "react";
import "./App.css";

class ProductFilter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: ["Phone", "Laptop", "Tablet", "TV"],
      filter: "All",
    };
  }

  handleFilterChange = (event) => {
    this.setState({ filter: event.target.value });
  };

  getFilteredProducts = () => {
    const { products, filter } = this.state;
    if (filter === "All") {
      return products;
    } else if (filter === "T") {
      return products.filter((product) => product.startsWith("T"));
    }
    return products;
  };

  render() {
    const filteredProducts = this.getFilteredProducts();
    return (
      <div className="container">
        <h2 className="title">Product List</h2>
        <select
          className="dropdown"
          onChange={this.handleFilterChange}
          value={this.state.filter}
        >
          <option value="All">All</option>
          <option value="T">Starts with "T"</option>
        </select>

        <ul className="product-list">
          {filteredProducts.map((product, index) => (
            <li key={index} className="product-item">
              {product}
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default ProductFilter;
