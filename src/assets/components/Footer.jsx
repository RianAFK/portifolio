import React from "react";
import { Github, Linkedin, Instagram, MessageCircle } from "lucide-react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">

        <div className="footer-brand">
          <h3 className="footer-logo">Nunes°</h3>
          <p className="footer-desc">Full Stack Developer.<br />Transformando ideias em código.</p>
        </div>

        <div className="footer-col">
          <span className="footer-heading">Navegação</span>
          <a href="#home">Home</a>
          <a href="#projects">Projetos</a>
          <a href="#about">Sobre</a>
          <a href="#contact">Contato</a>
        </div>

        <div className="footer-col">
          <span className="footer-heading">Social</span>
          <a href="https://github.com/RianAFK" target="_blank" rel="noreferrer">
            <Github size={14} /> GitHub
          </a>
          <a href="https://discord.com" target="_blank" rel="noreferrer">
            <MessageCircle size={14} /> Discord
          </a>
          <a href="https://wa.me/seunumero" target="_blank" rel="noreferrer">
            <MessageCircle size={14} /> WhatsApp
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© 2026 — Rian Nunes Colombaro</span>
      </div>
    </footer>
  );
};

export default Footer;