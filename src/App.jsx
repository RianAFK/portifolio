import './App.css'
import NavBar from './assets/components/NavBar';
import Hero from './assets/components/Hero';
import Gallery from './assets/components/Gallery';
import About from './assets/components/About';
import Contact from './assets/components/Contact';
import Footer from './assets/components/Footer';

function App() {

  return (
    <div>
      <NavBar />

      <div style={{ paddingTop: "70px" }}>
        <Hero/>
        <Gallery/>
        <About/>
        <Contact/>
        <Footer/>
      </div>

   </div>
  )
}

export default App
