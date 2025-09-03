
import { Routes, Route } from 'react-router-dom'
import './App.css'
import History from './pages/History'
import Home from './pages/Home'
import Landing from './pages/Landing'
import Header from './pages/components/Header'
import Footer from './pages/components/Footer'
import { ToastContainer } from 'react-toastify'

function App() {


  return (
    <>
    <ToastContainer position="top-right" autoClose={5000} closeOnClick={false} theme="colored"/>
      <Header />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />
        <Route path="/history" element={<History />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
