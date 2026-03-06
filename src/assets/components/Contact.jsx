import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-header">
          <h2 className="contact-title">Vamos trabalhar juntos?</h2>
          <p className="contact-subtitle">Me manda uma mensagem e respondo em breve.</p>
        </div>

        <form className="contact-form">
          <div className="input-group">
            <label>nome</label>
            <input type="text" placeholder="Seu nome" />
          </div>
          <div className="input-group">
            <label>email</label>
            <input type="email" placeholder="seu@email.com" />
          </div>
          <div className="input-group">
            <label>mensagem</label>
            <textarea rows="5" placeholder="Olá, vamos desenvolver algo?"></textarea>
          </div>
          <button className="contact-button" type="submit">
            Enviar mensagem →
          </button>
        </form>

      </div>
    </section>
  );
};

export default Contact;