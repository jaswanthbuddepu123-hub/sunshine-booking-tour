import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import BookTour from './pages/BookTour'
import Confirmation from './pages/Confirmation'
import AdminBookings from './pages/AdminBookings'
import './styles/global.css'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book-tour" element={<BookTour />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/admin" element={<AdminBookings />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
