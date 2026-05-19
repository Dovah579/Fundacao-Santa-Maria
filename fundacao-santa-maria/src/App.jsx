import { useState, useEffect, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Menu from './components/Menu'; 
import BarraAcessibilidade from './components/BarraAcessibilidade';
import Inicio from './pages/Inicio'; 
import Home from './pages/Home';   
import Aula from './pages/Aula';
import Contato from './pages/Contato';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import CriarMateria from './pages/CriarMateria';
import Mensagens from './pages/Mensagens'; 

// *PERFECT*

// Contexto para a Voz ser acessada em qualquer lugar
export const VozContext = createContext();

// NOVO: Componente para anunciar a mudança de página automaticamente
function AnunciadorRotas({ falar }) {
  const location = useLocation();

  useEffect(() => {
    // Mapeamento de nomes de rotas para fala amigável
    const nomesRotas = {
      '/': 'Início',
      '/login': 'Login',
      '/cadastro': 'Cadastro',
      '/aulas': 'Lista de Aulas',
      '/contato': 'Contato e Suporte',
      '/criar-materia': 'Área do Professor: Criar Matéria',
      '/mensagens': 'Área do Professor: Mensagens'
    };

    const nomeAtual = nomesRotas[location.pathname] || 'Nova Página';
    falar(`Página ${nomeAtual} carregada.`);
  }, [location, falar]);

  return null;
}

function App() {
  const [fontSizeBase, setFontSizeBase] = useState(18); // Fonte base aumentada para baixa visão
  const [user, setUser] = useState(() => {
    const salvo = localStorage.getItem('usuarioLogado');
    return salvo ? JSON.parse(salvo) : null;
  });

  const [vozAtiva, setVozAtiva] = useState(() => {
    const salvo = localStorage.getItem('vozAtiva');
    return salvo !== null ? JSON.parse(salvo) : true;
  });

  // Função de fala unificada com cancelamento de fila (evita sobreposição)
  const falarGlobal = (texto) => {
    if (!vozAtiva || !texto) {
      window.speechSynthesis.cancel();
      return;
    }
    window.speechSynthesis.cancel(); // Para a fala atual antes de começar a próxima
    const mensagem = new SpeechSynthesisUtterance(texto);
    mensagem.lang = 'pt-BR';
    mensagem.rate = 1.1; // Velocidade levemente aumentada para melhor fluidez
    window.speechSynthesis.speak(mensagem);
  };

  // Ouvinte Global focado em Teclado (Focus) e Mouse (Hover)
  useEffect(() => {
    const lidarComEvento = (e) => {
      const elemento = e.target;
      
      // Prioridade: aria-label, depois texto interno, depois placeholder
      const textoParaLer = elemento.getAttribute('aria-label') || elemento.innerText || elemento.placeholder;
      
      const tagsInterativas = ['BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA'];
      if (textoParaLer && (tagsInterativas.includes(elemento.tagName) || elemento.getAttribute('role') === 'button')) {
        falarGlobal(textoParaLer);
      }
    };

    if (vozAtiva) {
      // O 'focusin' é o mais importante para usuários cegos (Navegação via TAB)
      window.addEventListener('focusin', lidarComEvento);
      window.addEventListener('mouseover', lidarComEvento);
    }

    return () => {
      window.removeEventListener('focusin', lidarComEvento);
      window.removeEventListener('mouseover', lidarComEvento);
    };
  }, [vozAtiva]);

  const fazerLogin = (dados) => {
    setUser(dados);
    localStorage.setItem('usuarioLogado', JSON.stringify(dados));
  };

  const fazerLogoff = () => {
    falarGlobal("Saindo da conta. Até logo!");
    setUser(null);
    localStorage.removeItem('usuarioLogado');
    // Pequeno delay para a voz completar antes do redirect
    setTimeout(() => {
      window.location.href = '/login';
    }, 1000);
  };

  // Layout focado em alto contraste e clareza
 const estiloLayoutGlobal = {
    fontSize: `${fontSizeBase}px`,
    minHeight: '100vh',
    width: '100vw', // Força a largura da janela de visualização (viewport)
    display: 'flex',
    flexDirection: 'column',
    fontFamily: 'Segoe UI, Roboto, sans-serif',
    backgroundColor: '#ffffff',
    margin: 0,
    padding: 0,
    overflowX: 'hidden' // Evita barra de rolagem horizontal indesejada
  };

  const isProfessor = user?.cargo === 'professor' || user?.tipo === 'professor';

  return (
    <VozContext.Provider value={{ vozAtiva, setVozAtiva, falarGlobal }}>
      <style>{`
        body, html { margin: 0; padding: 0; width: 100%; }
        /* Foco visível reforçado para quem tem baixa visão */
        *:focus {
          outline: 4px solid #0ea5e9 !important;
          outline-offset: 2px;
        }
      `}</style>

      <Router>
        {/* O Anunciador precisa estar dentro do Router */}
        <AnunciadorRotas falar={falarGlobal} />

        <div style={estiloLayoutGlobal}>
          
          <BarraAcessibilidade
            aumentarFonte={() => setFontSizeBase(f => f + 2)}
            diminuirFonte={() => setFontSizeBase(f => (f > 14 ? f - 2 : f))}
            resetarFonte={() => setFontSizeBase(18)}
            vozAtiva={vozAtiva}
            setVozAtiva={setVozAtiva}
          />

          {user && <Menu fazerLogoff={fazerLogoff} />}

          <main style={{ flex: 1, width: '100%' }}>
            <Routes>
              <Route path="/login" element={!user ? <Login onLogin={fazerLogin} /> : <Navigate to="/" />} />
              <Route path="/cadastro" element={<Cadastro />} />
              
              <Route path="/" element={user ? <Inicio user={user} /> : <Navigate to="/login" />} />
              <Route path="/aulas" element={user ? <Home user={user} /> : <Navigate to="/login" />} />
              <Route path="/aula/:id" element={user ? <Aula /> : <Navigate to="/login" />} />
              <Route path="/contato" element={user ? <Contato /> : <Navigate to="/login" />} />
              
              <Route path="/criar-materia" element={isProfessor ? <CriarMateria /> : <Navigate to="/" />} />
              <Route path="/editar-materia/:id" element={isProfessor ? <CriarMateria /> : <Navigate to="/" />} />
              <Route path="/mensagens" element={isProfessor ? <Mensagens /> : <Navigate to="/" />} />

              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>

          <footer style={{ 
            padding: '30px', 
            textAlign: 'center', 
            backgroundColor: '#1e293b', 
            color: 'white',
            width: '100%'
          }}>
            <p style={{ margin: 0, fontWeight: 'bold' }}>Fundação Santa Maria © 2026</p>
            <p style={{ margin: '5px 0 0 0', fontSize: '0.9rem' }}>Plataforma adaptada para Deficiência Visual</p>
          </footer>
        </div>

        {/* Div invisível para anúncios prioritários via ARIA-LIVE */}
        <div aria-live="assertive" style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}></div>
      </Router>
    </VozContext.Provider>
  );
}

export default App;