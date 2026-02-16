function FilterBar({ filter, setFilter }) {
    return (
        <div className="filter-bar">
            <button className={filter === "All" ? "active" : ""} onClick={() => setFilter("All")}>All</button>
            <button className={filter === "Available" ? "active" : ""} onClick={() => setFilter("Available")}>Available</button>
            <button className={filter === "Occupied" ? "active" : ""} onClick={() => setFilter("Occupied")}>Occupied</button>
        </div>
    );
}

export default FilterBar;