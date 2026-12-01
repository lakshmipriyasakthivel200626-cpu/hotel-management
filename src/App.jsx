
import Navbar from './components/Navbar';
import HotelForm from './components/HotelForm';
import './App.css';
import { HelmetProvider } from 'react-helmet-async';

function App() {
    return (
        <HelmetProvider>
            <div>
                <Navbar />
                <h1>Welcome to Hotel Booking</h1>
                <HotelForm />
            </div>
        </HelmetProvider>
    );
}

export default App;
