import './App.css'
import DetailsPage from './pages/DetailsPage'
import { Routes, Route } from "react-router-dom";
import HomePage from './pages/HomePage'
import BookingPageOne from './pages/BookingPageOne';
import BookingPageTwo from './pages/BookingPageTwo';
import BookingPageThree from './pages/BookingPageThree';

function App() {
  

  return (
    <Routes>
      {/* Home Page Route */}
      <Route path="/" element={<HomePage />} />

      {/* Details Page Route */}
      <Route path="/details" element={<DetailsPage />} />
      <Route path="/booking1" element={<BookingPageOne />} />
      <Route path="/booking2" element={<BookingPageTwo />} />
      <Route path="/booking3" element={<BookingPageThree />} />
      
    </Routes>
  )
}

export default App
