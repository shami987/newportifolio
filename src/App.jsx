import {React,useEffect} from 'react';
import aos from 'aos'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Button from './components/Button';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import "./App.css";


function App() {
  useEffect(()=>{
    aos.init({
      duration:1000,
    })
  },[])
  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b16] text-white">
<Navbar/>
   <Hero/>
   <About/>
   <Skills/>
   <Projects/>
   <Contact/>
    </div>
   
  )
}
export default App
