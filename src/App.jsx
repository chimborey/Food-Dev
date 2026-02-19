import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Home from './Page/Home'
import Header from './Page/Header'
import Footer from './Page/Footer'
import About from './Page/About'
import Reviews from './Page/Reviews'
import Menu from './Page/Menu'
const App = () => {
  // AOS
  React.useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 100,
      once: false
    })
  }, [])
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/menu' element={<Menu />}></Route>
        <Route path='/reviews' element={<Reviews />}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App