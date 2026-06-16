import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Projetos from './pages/Projetos';
import './App.css';

export default function App() {
  const estiloBotao = ({ isActive }) => ({
    padding: "0.5rem 1.2rem",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "bold",
    textDecoration: "none",
    color: isActive ? "#fff" : "#333",
    backgroundColor: isActive ? "#791E94" : "#e2e8f0",
  });

  return (
    <BrowserRouter>
      <header className="navbar">
        <div className="nav-logo">Meu Portfólio</div>
        <nav className="nav-links">
          <NavLink to="/" end style={estiloBotao} className="nav-item">Inicio</NavLink>
          <NavLink to="/sobre" style={estiloBotao} className="nav-item">Sobre</NavLink>
          <NavLink to="/projetos" style={estiloBotao} className="nav-item">Projetos</NavLink>
        </nav>
      </header>

      <main className="conteudo-principal">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/projetos" element={<Projetos />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}