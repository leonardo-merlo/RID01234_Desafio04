import './index.css'
import { useState, useEffect } from 'react'
import Navbar from './components/navbar'
import About from './components/about'
import Projects from './components/projects'
import Tools from './components/tools'
import Timeline from './components/timeline'
import Footer from './components/footer'
import Skills from './components/skills'

function App() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <div className="min-h-screen bg-[#0F1624] text-white dark:bg-white dark:text-black">
      
      <Navbar darkMode={darkMode} toggleTheme={() => setDarkMode(!darkMode)} />

      <div className="container">
        <About />
        <Timeline />
        <Projects />
        <Tools />
        <Skills />
      </div>

      <Footer />
    </div>
  )
}

export default App
