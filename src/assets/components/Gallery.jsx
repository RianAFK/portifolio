import React from 'react'
import "./Gallery.css"

const Gallery = () => {
    const projetos = [
        {
            id: 1,
            nome: "Calculadora de IMC",
            description: "Plataforma que calcula o IMC",
            techs: ["React"],
        },
        {
            id: 2,
            nome: "TCC",
            description: "Projeto de conclusão de curso - DEV",
            techs: ["React", "C#", "HTML", "CSS"],
        },
        {
            id: 3,
            nome: "E_Commerce C#",
            description: "Plataforma completa com sistema de login e Autenticação",
            techs: ["React", "C#"],
        },
    ]
  return (

    <section className="gallery-section" id="projects">

        <h2 className="section-title">My Projects</h2>
        <div className="gallery-grid">
            {projetos.map((projeto) => (
                <div key={projeto.id}
                    className="card">

                    <div className="card-header">
                    </div>

                    <div className="card-content">
                        <span className="card-tag">const Projetos =</span>
                        <h3 className="card-title"> "{projeto.nome}" </h3>
                        <p className="card-text">{projeto.description}</p>
                    </div>

                    <div className="card-tech-stack">
                        {projeto.techs.map((tech) => (
                            <span key={tech} className="tech-item">
                                {tech}
                            </span>
                        ))}
                    </div>

                </div>
            ))}
        </div>

    </section>
  )
}

export default Gallery