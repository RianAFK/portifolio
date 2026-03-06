import "./NavBar.css"
import React from 'react'

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <a href="#home">Runes°</a>
      </div>

      <span className="nav-status">Disponível para projetos</span>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#projects">Projetos</a></li>
        <li><a href="#about">Sobre</a></li>
        <li><a href="#contact">Contato</a></li>
      </ul>

      <a href="mailto:rian.n.colombaro@gmail.com" className="nav-email">rian.n.colombaro@gmail.com</a>
    </nav>
  )
}

export default NavBar