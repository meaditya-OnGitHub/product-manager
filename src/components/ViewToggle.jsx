function ViewToggle({ viewType, setViewType }) {
    return (
      <div className="toggle">
        <button
          className={viewType === "list" ? "active" : ""}
          onClick={() => setViewType("list")}
        >
          List View
        </button>
        <button
          className={viewType === "card" ? "active" : ""}
          onClick={() => setViewType("card")}
        >
          Card View
        </button>
      </div>
    );
  }
  
  export default ViewToggle;
  