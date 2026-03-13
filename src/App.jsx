import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SearchForm from './components/SearchForm';
import Categories from './components/Categories';
import Partners from './components/Partners';
import Reviews from './components/Reviews';
import Vacancy from './components/Vacancy';
import Contact from './components/Contact';
import Footer from './components/Footer';

function Home() {
  return (
    <div className="font-sans antialiased text-zinc-900 bg-white scroll-smooth selection:bg-red-500 selection:text-white">
      <Navbar />
      <Hero />
      <SearchForm />
      <Categories />
      <Partners />
      <Reviews />
      <Contact />
      <Vacancy />
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
