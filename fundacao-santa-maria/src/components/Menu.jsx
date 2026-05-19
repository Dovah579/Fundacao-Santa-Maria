import { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { VozContext } from '../App';

// *PERFECT*

function Menu({ fazerLogoff }) {
  const [naoLidas, setNaoLidas] = useState(0);
  const { falarGlobal } = useContext(VozContext);
  const location = useLocation();

  // Recupera dados do usuário para personalização da experiência
  const user = JSON.parse(localStorage.getItem('usuarioLogado')) || { nome: "Visitante", cargo: "visitante" };
  const isProfessor = user.cargo === 'professor' || user.tipo === 'professor';

  useEffect(() => {
    const mensagens = JSON.parse(localStorage.getItem('mensagens')) || [];
    const pendentes = mensagens.filter(m => m.lida === false).length;
    setNaoLidas(pendentes);
  }, [location.pathname]);

  const handleSair = () => {
    // Feedback imediato da ação de saída
    falarGlobal("Encerrando sua sessão. Voltando para a tela de login.");
    if (fazerLogoff) {
      fazerLogoff();
    }
  };

  // Estilo focado em alto contraste e foco teclado evidente
  const linkStyle = (caminho) => ({
    textDecoration: 'none',
    color: location.pathname === caminho ? '#ffffff' : '#e2e8f0',
    fontWeight: '800',
    fontSize: '1.2rem',
    padding: '12px 20px',
    borderRadius: '12px',
    backgroundColor: location.pathname === caminho ? '#0ea5e9' : 'transparent',
    border: location.pathname === caminho ? '2px solid #ffffff' : '2px solid transparent',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    position: 'relative',
    outline: 'none' // O foco é tratado via CSS global no App.jsx
  });

  return (
    <nav 
      role="navigation" 
      aria-label="Menu Principal"
      style={{ 
        backgroundColor: '#1e293b', // Fundo escuro para alto contraste com texto claro
        padding: '10px 30px', 
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        borderBottom: '5px solid #0ea5e9',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}
    >
      
      {/* LOGO E BOAS VINDAS - Identificação da plataforma */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <h1 style={{ margin: 0, color: '#ffffff', fontSize: '1.6rem', fontWeight: '900' }}>
          Educa<span style={{ color: '#38bdf8' }}>Acessível</span>
        </h1>
        <div 
          aria-label={`Usuário logado: ${user.nome}`}
          style={{ 
            backgroundColor: '#334155', 
            padding: '8px 18px', 
            borderRadius: '30px', 
            color: '#38bdf8', 
            fontWeight: 'bold',
            border: '1px solid #475569'
          }}
        >
          Olá, {user.nome}!
        </div>
      </div>

      {/* LINKS DE NAVEGAÇÃO - Com suporte a leitura por foco e mouse */}
      <div role="menubar" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        
        <Link 
          to="/" 
          role="menuitem"
          style={linkStyle('/')}
          aria-label="Ir para a Página Inicial"
          onFocus={() => falarGlobal("Link: Início")}
          onMouseEnter={() => falarGlobal("Ir para o Início")}
        >
          <span aria-hidden="true">🏠</span> Início
        </Link>

        <Link 
          to="/aulas" 
          role="menuitem"
          style={linkStyle('/aulas')}
          aria-label="Ir para a Lista de Aulas Disponíveis"
          onFocus={() => falarGlobal("Link: Aulas")}
          onMouseEnter={() => falarGlobal("Ver lista de aulas")}
        >
          <span aria-hidden="true">📚</span> Aulas
        </Link>

        {/* Ferramentas do Professor */}
        {isProfessor && (
          <>
            <Link 
              to="/criar-materia" 
              role="menuitem"
              style={linkStyle('/criar-materia')}
              aria-label="Criar nova matéria para os alunos"
              onFocus={() => falarGlobal("Link: Criar nova Aula")}
              onMouseEnter={() => falarGlobal("Criar nova aula")}
            >
              <span aria-hidden="true">➕</span> Criar Aula
            </Link>

            <Link 
              to="/mensagens" 
              role="menuitem"
              style={linkStyle('/mensagens')}
              aria-label={`Respostas dos alunos. ${naoLidas > 0 ? `Você tem ${naoLidas} novas mensagens.` : 'Nenhuma mensagem pendente.'}`}
              onFocus={() => falarGlobal(`Link: Respostas. ${naoLidas} notificações.`)}
              onMouseEnter={() => falarGlobal("Ver respostas dos alunos")}
            >
              <span aria-hidden="true">📩</span> Respostas
              
              {naoLidas > 0 && (
                <span style={{
                  backgroundColor: '#ef4444',
                  color: 'white',
                  borderRadius: '8px',
                  padding: '2px 8px',
                  fontSize: '0.9rem',
                  fontWeight: '900',
                  marginLeft: '5px',
                  border: '2px solid #ffffff'
                }}>
                  {naoLidas}
                </span>
              )}
            </Link>
          </>
        )}

        <button 
          onClick={handleSair}
          aria-label="Sair do sistema"
          style={{ 
            marginLeft: '15px', 
            padding: '12px 25px', 
            backgroundColor: '#ef4444', 
            color: 'white', 
            border: '2px solid #ffffff', 
            borderRadius: '12px', 
            fontWeight: '800', 
            fontSize: '1.1rem', 
            cursor: 'pointer',
            transition: 'transform 0.2s'
          }}
          onFocus={() => falarGlobal("Botão: Sair do sistema")}
          onMouseEnter={() => falarGlobal("Sair da conta")}
        >
          SAIR
        </button>

      </div>
    </nav>
  );
}

export default Menu;