import React from 'react'
import Navbarcom from './components/Navbarcom'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import './bootstrap.min.css'

function App() {
  return (
    <>
      <Navbarcom/>
      <Home/>
      <Skills/>
      <Projects/>
      <Contact/>
    </>
  )
}

export default App