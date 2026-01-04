import useDebounce from "../hooks/useDebounce";
import ProductTable from "./ProductTable";
import ProductCard from "./ProductCard";

function ProductList({
  products,
  searchTerm,
  viewType,
  setEditingProduct,
  currentPage,
  PRODUCTS_PER_PAGE
}) {
  const debouncedSearch = useDebounce(searchTerm, 500);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const indexOfLast = currentPage * PRODUCTS_PER_PAGE;
  const indexOfFirst = indexOfLast - PRODUCTS_PER_PAGE;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);

  if (currentProducts.length === 0) {
    return <p>No products found</p>;
  }

  return viewType === "list" ? (
    <ProductTable
      products={currentProducts}
      setEditingProduct={setEditingProduct}
    />
  ) : (
    <ProductCard
      products={currentProducts}
      setEditingProduct={setEditingProduct}
    />
  );
}

export default ProductList;
