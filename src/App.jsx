import './App.css'
import DetailsPage from './pages/DetailsPage'
import { Routes, Route } from "react-router-dom";
import HomePage from './pages/HomePage'
import BookingPageOne from './pages/BookingPageOne';
import BookingPageTwo from './pages/BookingPageTwo';
import BookingPageThree from './pages/BookingPageThree';
import Login from './pages/Login';
import SignIn from './pages/SignIn';
import LoginSuccess from './pages/LoginSuccess';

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
      <Route path="/login" element={<Login />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/loginsuccess" element={<LoginSuccess />} />
      
    </Routes>
  )
}

export default App
