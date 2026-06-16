import { useNavigate } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1>Meu nome é Luiz Gabriel!</h1>
      <h2>Estudante do 5° período de informatica no IFRJ</h2>
      <p>Este é meu portifólio, aqui você encontrará algumas das minhas habilidades e projetos</p>
      
      <button className="cta-button" onClick={() => navigate('/sobre')}>
        Sobre mim
      </button>
    </div>
  );
}