function HotelFilters({
    search,
    setSearch,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice
}) {
    return (
        <div className="hotel-filters">

            <div className="form-group">
                <label>Search Hotel</label>
                <input
                    type="text"
                    placeholder="Search by hotel name"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Minimum Price</label>
                <input
                    type="number"
                    placeholder="Enter minimum price"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Maximum Price</label>
                <input
                    type="number"
                    placeholder="Enter maximum price"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                />
            </div>

        </div>
    );
}

export default HotelFilters;