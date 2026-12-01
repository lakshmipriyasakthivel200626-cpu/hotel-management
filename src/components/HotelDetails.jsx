
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';

function HotelDetails({ hotel, onBack }) {
    const [userLocation, setUserLocation] = useState(null);
    const [locationError, setLocationError] = useState('');

    const getCurrentLocation = () => {
        if (!navigator.geolocation) {
            setLocationError('Geolocation is not supported by your browser.');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setUserLocation({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                });
                setLocationError('');
            },
            () => {
                setLocationError('Unable to get your location. Please allow location access.');
            },
            {
                enableHighAccuracy: true,
                timeout: 10000
            }
        );
    };

    return (
        <div className="hotel-details">
            <Helmet>
                <title>{hotel.title} | Hotel Details</title>
                <meta
                    name="description"
                    content={`View details, price and location for ${hotel.title}.`}
                />
            </Helmet>

            <h2>{hotel.title}</h2>

            {hotel.image && (
                <img
                    src={hotel.image}
                    alt={hotel.title}
                    width="300"
                />
            )}

            <p>
                <strong>Description:</strong> {hotel.description}
            </p>

            <p>
                <strong>Price:</strong> ₹{hotel.price}
            </p>

            <p>
                <strong>Latitude:</strong> {hotel.latitude}
            </p>

            <p>
                <strong>Longitude:</strong> {hotel.longitude}
            </p>

            <button
                type="button"
                onClick={getCurrentLocation}
            >
                Get My Current Location
            </button>

            {locationError && (
                <p>{locationError}</p>
            )}

            {userLocation && (
                <div>
                    <h3>Your Current Location</h3>

                    <p>
                        Latitude: {userLocation.latitude}
                    </p>

                    <p>
                        Longitude: {userLocation.longitude}
                    </p>

                    <a
                        href={`https://www.google.com/maps/dir/?api=1&origin=${userLocation.latitude},${userLocation.longitude}&destination=${hotel.latitude},${hotel.longitude}`}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Get Directions to Hotel
                    </a>
                </div>
            )}

            <h3>Hotel Location</h3>

            <iframe
                title="Hotel Location Map"
                width="100%"
                height="300"
                style={{
                    border: 0,
                    borderRadius: '10px'
                }}
                loading="lazy"
                src={`https://maps.google.com/maps?q=${hotel.latitude},${hotel.longitude}&z=15&output=embed`}
                allowFullScreen
            />

            <button
                type="button"
                onClick={onBack}
            >
                Back to Hotel List
            </button>
        </div>
    );
}

export default HotelDetails;
