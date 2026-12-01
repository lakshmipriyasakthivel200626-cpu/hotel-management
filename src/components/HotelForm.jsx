
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setHotels } from '../features/hotels/hotelSlice';
import HotelCard from './HotelCard';
import Pagination from './Pagination';
import HotelFilters from './HotelFilters';
import HotelDetails from './HotelDetails';
import { Helmet } from 'react-helmet-async';

const API_URL = 'http://localhost:5000/api/hotels';
const IMAGE_URL = 'http://localhost:5000/uploads/';

function HotelForm() {
    const dispatch = useDispatch();

    const { hotels, totalHotels } = useSelector(
        (state) => state.hotels
    );

    const [selectedHotel, setSelectedHotel] = useState(null);
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [latitude, setLatitude] = useState('');
    const [longitude, setLongitude] = useState('');
    const [price, setPrice] = useState('');
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const hotelsPerPage = 2;

    const fetchHotels = async () => {
        try {
            setLoading(true);

            const params = new URLSearchParams();

            if (search.trim()) {
                params.append('title', search.trim());
            }

            if (minPrice !== '') {
                params.append('minPrice', minPrice);
            }

            if (maxPrice !== '') {
                params.append('maxPrice', maxPrice);
            }

            params.append('limit', hotelsPerPage);
            params.append(
                'offset',
                (currentPage - 1) * hotelsPerPage
            );

            const response = await fetch(
                `${API_URL}?${params.toString()}`
            );

            if (!response.ok) {
                throw new Error('Failed to fetch hotels');
            }

            const data = await response.json();

            const hotelList = Array.isArray(data)
                ? data
                : data.hotels || [];

            const updatedHotels = hotelList.map((hotel) => ({
                ...hotel,
                image: hotel.image
                    ? `${IMAGE_URL}${hotel.image}`
                    : null
            }));

            dispatch(setHotels({
                hotels: updatedHotels,
                total: Array.isArray(data)
                    ? data.length
                    : Number(data.total ?? updatedHotels.length)
            }));

        } catch (error) {
            console.error('Fetch error:', error);

            dispatch(setHotels({
                hotels: [],
                total: 0
            }));

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHotels();
    }, [search, minPrice, maxPrice, currentPage]);

    const clearForm = () => {
        setTitle('');
        setDescription('');
        setLatitude('');
        setLongitude('');
        setPrice('');
        setImage(null);
        setImagePreview(null);
        setEditId(null);
    };

    const handleImageChange = (event) => {
        const selectedImage = event.target.files[0];

        if (!selectedImage) {
            return;
        }

        if (!selectedImage.type.startsWith('image/')) {
            alert('Please select a valid image');
            event.target.value = '';
            return;
        }

        setImage(selectedImage);

        if (imagePreview && imagePreview.startsWith('blob:')) {
            URL.revokeObjectURL(imagePreview);
        }

        const previewUrl = URL.createObjectURL(selectedImage);
        setImagePreview(previewUrl);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const formData = new FormData();

            formData.append('title', title);
            formData.append('description', description);
            formData.append('latitude', latitude);
            formData.append('longitude', longitude);
            formData.append('price', price);

            if (image) {
                formData.append('image', image);
            }

            let response;

            if (editId !== null) {
                response = await fetch(`${API_URL}/${editId}`, {
                    method: 'PUT',
                    body: formData
                });
            } else {
                response = await fetch(API_URL, {
                    method: 'POST',
                    body: formData
                });
            }

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || 'Something went wrong'
                );
            }

            alert(result.message);

            clearForm();

            if (currentPage !== 1) {
                setCurrentPage(1);
            } else {
                await fetchHotels();
            }

        } catch (error) {
            console.error('Submit error:', error);
            alert(error.message);
        }
    };

    const deleteHotel = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this hotel?'
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || 'Delete failed'
                );
            }

            alert(result.message);

            if (currentPage !== 1) {
                setCurrentPage(1);
            } else {
                await fetchHotels();
            }

        } catch (error) {
            console.error('Delete error:', error);
            alert(error.message);
        }
    };

    const handleEdit = (hotel) => {
        setTitle(hotel.title);
        setDescription(hotel.description);
        setLatitude(hotel.latitude);
        setLongitude(hotel.longitude);
        setPrice(hotel.price);
        setImage(null);
        setImagePreview(hotel.image);
        setEditId(hotel.id);

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const totalPages = Math.ceil(
        totalHotels / hotelsPerPage
    );

    const currentHotels = hotels;

    if (selectedHotel !== null) {
        return (
            <>
                <Helmet>
                    <title>
                        {selectedHotel.title} | Hotel Details
                    </title>
                    <meta
                        name="description"
                        content={selectedHotel.description}
                    />
                </Helmet>

                <HotelDetails
                    hotel={selectedHotel}
                    onBack={() => setSelectedHotel(null)}
                />
            </>
        );
    }

    return (
        <>
            <Helmet>
                <title>Hotel Management | Hotel List</title>
                <meta
                    name="description"
                    content="Browse, search, add, edit and manage hotel listings."
                />
            </Helmet>

            <form onSubmit={handleSubmit}>
                <h2>
                    {editId !== null ? 'Edit Hotel' : 'Add Hotel'}
                </h2>

                <div className="form-group">
                    <label>Hotel Title</label>
                    <input
                        type="text"
                        placeholder="Enter Hotel Name"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Hotel Description</label>
                    <textarea
                        placeholder="Enter hotel description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Latitude</label>
                    <input
                        type="number"
                        step="any"
                        min="-90"
                        max="90"
                        placeholder="Enter latitude"
                        value={latitude}
                        onChange={(e) => setLatitude(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Longitude</label>
                    <input
                        type="number"
                        step="any"
                        min="-180"
                        max="180"
                        placeholder="Enter longitude"
                        value={longitude}
                        onChange={(e) => setLongitude(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Hotel Price</label>
                    <input
                        type="number"
                        step="any"
                        min="0"
                        placeholder="Enter hotel price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Hotel Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        required={editId === null}
                        onChange={handleImageChange}
                    />
                </div>

                {imagePreview && (
                    <div>
                        <h3>Image Preview</h3>
                        <img
                            src={imagePreview}
                            alt="Hotel Preview"
                            width="200"
                        />
                    </div>
                )}

                <button type="submit">
                    {editId !== null ? 'Update Hotel' : 'Add Hotel'}
                </button>

                {editId !== null && (
                    <button
                        type="button"
                        onClick={clearForm}
                    >
                        Cancel Edit
                    </button>
                )}

                <HotelFilters
                    search={search}
                    setSearch={(value) => {
                        setSearch(value);
                        setCurrentPage(1);
                    }}
                    minPrice={minPrice}
                    setMinPrice={(value) => {
                        setMinPrice(value);
                        setCurrentPage(1);
                    }}
                    maxPrice={maxPrice}
                    setMaxPrice={(value) => {
                        setMaxPrice(value);
                        setCurrentPage(1);
                    }}
                />

                <h2>Hotel List</h2>

                {loading && <p>Loading hotels...</p>}

                {!loading && currentHotels.map((hotel) => (
                    <HotelCard
                        key={hotel.id}
                        hotel={hotel}
                        onDelete={() => deleteHotel(hotel.id)}
                        onEdit={() => handleEdit(hotel)}
                        onView={() => setSelectedHotel(hotel)}
                    />
                ))}

                {!loading && totalHotels === 0 && (
                    <p>No hotels found.</p>
                )}

                {totalPages > 1 && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                )}
            </form>
        </>
    );
}

export default HotelForm;
