
function HotelCard({ hotel, onDelete, onEdit, onView }) {
    if (!hotel) {
        return null;
    }

    return (
        <div className="hotel-card">

            {hotel.image && (
                <img
                    src={hotel.image}
                    alt={hotel.title || "Hotel"}
                    className="hotel-image"
                />
            )}

            <div className="hotel-card-content">

                <h2>{hotel.title}</h2>

                <p>{hotel.description}</p>

                <h3>Price: ₹{hotel.price}</h3>

                <p>Latitude: {hotel.latitude}</p>

                <p>Longitude: {hotel.longitude}</p>

                <div className="hotel-card-buttons">

                    <button type="button" onClick={onView}>
                        View Details
                    </button>

                    <button type="button" onClick={onEdit}>
                        Edit
                    </button>

                    <button type="button" onClick={onDelete}>
                        Delete
                    </button>

                </div>

            </div>
        </div>
    );
}

export default HotelCard;
