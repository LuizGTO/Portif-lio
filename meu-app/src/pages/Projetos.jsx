import { useNavigate } from 'react-router-dom';
import './Projetos.css';

export default function Projetos() {
  const navigate = useNavigate();
  
  const listaProjetos = [
    {
      id: 1,
      titulo: "Cookie Clicker",
      descricao: "Um clone do jogo Cookie Clicker",
      link: "https://github.com/LuizGTO/Cookie",
    },
    {
      id: 2,
      titulo: "Site sobre Zelda",
      descricao: "Trabalho final da matéria de desenvolvimento web 2",
      link: "https://github.com/LuizGTO/TralhoFinal",
    },
    {
      id: 3,
      titulo: "Jogo autoral",
      descricao: "Jogo feito para a matéria de projeto final inspirado em Pokemon com tema de futebol",
      link: "https://github.com/Rayrarpa/futemon",
    }
  ];

  return (
    <div className="projetos-container">
      <h1>Meus Projetos</h1>
      <div className="projetos-grid">
        {listaProjetos.map((proj) => (
          <div key={proj.id} className="projeto-card">
            <h3>{proj.titulo}</h3>
            <p>{proj.descricao}</p>
            <a href={proj.link} target="_blank" rel="noopener noreferrer" className="projeto-link">
              Ver no GitHub
            </a>
          </div>
        ))}
      </div>

      <button className="cta-button" onClick={() => navigate('/')}>
        Home
      </button>
    </div>
  );
}