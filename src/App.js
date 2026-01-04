import { useState } from "react";
import initialProducts from "./data/initialProducts";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import SearchBar from "./components/SearchBar";
import ViewToggle from "./components/ViewToggle";
import Pagination from "./components/Pagination";
import "./App.css";

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewType, setViewType] = useState("list");
  const [editingProduct, setEditingProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const PRODUCTS_PER_PAGE = 5;

  return (
    <div className="container">
      <h1>Product Manager</h1>

      <SearchBar onSearch={setSearchTerm} />
      <ViewToggle viewType={viewType} setViewType={setViewType} />

      <ProductForm
        products={products}
        setProducts={setProducts}
        editingProduct={editingProduct}
        setEditingProduct={setEditingProduct}
      />

      <ProductList
        products={products}
        searchTerm={searchTerm}
        viewType={viewType}
        setEditingProduct={setEditingProduct}
        currentPage={currentPage}
        PRODUCTS_PER_PAGE={PRODUCTS_PER_PAGE}
      />

      <Pagination
        totalProducts={products.length}
        PRODUCTS_PER_PAGE={PRODUCTS_PER_PAGE}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default App;
