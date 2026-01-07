import React from 'react'
import Home from './components/Home.jsx'
import Contact from './components/contact.jsx'
import About from './components/about.jsx'
import {Routes,Route,Link} from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
function App() {
  return (
    <>
      <Header></Header>
      <br/>
      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/about">About</Link> | 
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home></Home>} />
        <Route path="/about" element={<About></About>} />
        <Route path="/contact" element={<Contact></Contact>} />
      </Routes>
      <br/><br/>
      <Footer></Footer>
    </>
  );
}

 
export default App