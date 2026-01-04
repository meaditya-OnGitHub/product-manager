function Pagination({ totalProducts, PRODUCTS_PER_PAGE, currentPage, setCurrentPage }) {
    const pages = Math.ceil(totalProducts / PRODUCTS_PER_PAGE);
  
    return (
      <div className="pagination">
        {[...Array(pages)].map((_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? "active" : ""}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    );
  }
  
  export default Pagination;
  