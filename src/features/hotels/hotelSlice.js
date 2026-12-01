
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    hotels: [],
    totalHotels: 0,
    loading: false,
    error: null
};

const hotelSlice = createSlice({
    name: 'hotels',
    initialState,
    reducers: {
        setHotels: (state, action) => {
            state.hotels = action.payload.hotels;
            state.totalHotels = action.payload.total;
        },
        addHotel: (state, action) => {
            state.hotels.unshift(action.payload);
            state.totalHotels += 1;
        },
        updateHotel: (state, action) => {
            const index = state.hotels.findIndex(
                hotel => hotel.id === action.payload.id
            );

            if (index !== -1) {
                state.hotels[index] = action.payload;
            }
        },
        deleteHotel: (state, action) => {
            state.hotels = state.hotels.filter(
                hotel => hotel.id !== action.payload
            );
            state.totalHotels -= 1;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
        }
    }
});

export const {
    setHotels,
    addHotel,
    updateHotel,
    deleteHotel,
    setLoading,
    setError
} = hotelSlice.actions;

export default hotelSlice.reducer;
