import { useNavigate } from 'react-router-dom';
import './Sobre.css';

export default function Sobre() {
  const navigate = useNavigate();
  const habilidades = ["JavaScript intermediario", "HTML5 & CSS3", "GitHub", "Inglês intermediario", "SQL", "Pixel Art"];

  return (
    <div className="sobre-container">
      <h1>Sobre Mim</h1>
      <div className="sobre-conteudo">
        <p>
          Sempre me interessei por computação e após entrar no IF comecei a estudar principalmente programação.
        </p>
        
        <h3>Minhas Habilidades</h3>
        <ul className="habilidades-lista">
          {habilidades.map((hab, index) => (
            <li key={index} className="habilidade-item">{hab}</li>
          ))}
        </ul>
      </div>

      <button className="cta-button" onClick={() => navigate('/projetos')}>
        Ver Meus Projetos
      </button>
    </div>
  );
}