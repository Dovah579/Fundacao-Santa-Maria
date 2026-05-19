import { useState, useEffect, useContext } from 'react'; 
import { useNavigate } from 'react-router-dom';
import { VozContext } from '../App'; 

function Inicio({ user }) {
  const navigate = useNavigate();
  const { falarGlobal } = useContext(VozContext);

  const [alunosVisuais, setAlunosVisuais] = useState([]);
  const [mensagensNaoLidas, setMensagensNaoLidas] = useState(0);

  // *PERFECT*

  useEffect(() => {
    // 1. Filtra apenas alunos (todos agora são considerados deficiência visual no novo sistema)
    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios')) || [];
    const alunos = usuariosSalvos.filter(u => u?.cargo === 'aluno');
    setAlunosVisuais(alunos);

    // 2. Processamento das Mensagens
    const mensagens = JSON.parse(localStorage.getItem('mensagens')) || [];
    const naoLidasCount = mensagens.filter(m => !m.lida).length;
    setMensagensNaoLidas(naoLidasCount);

    // Anúncio inicial para o aluno
    if (user?.cargo === 'aluno') {
      falarGlobal(`Olá ${user.nome}. Você está no seu painel principal. Use a tecla TAB para navegar entre suas aulas.`);
    }
  }, [user]);

  // Estilos de Alto Contraste
  const sectionStyle = {
    padding: '40px 20px',
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    border: '4px solid #1e293b',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    marginTop: '30px'
  };

  const bigButtonStyle = (color) => ({
    padding: '25px 40px',
    fontSize: '1.5rem',
    backgroundColor: color,
    color: 'white',
    border: '3px solid #ffffff',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: '900',
    width: '100%',
    maxWidth: '400px',
    transition: 'transform 0.2s',
    boxShadow: '0 8px 15px rgba(0,0,0,0.2)'
  });

  const isProfessor = user?.cargo === 'professor' || user?.tipo === 'professor';

  return (
    <main style={{ padding: '30px', width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: '#1e293b', fontSize: '3rem', margin: 0, fontWeight: '900' }}>
          Painel de Controle
        </h1>
        <p style={{ fontSize: '1.4rem', color: '#475569', fontWeight: 'bold' }}>
          Bem-vindo, {user?.nome || 'Usuário'}.
        </p>
      </header>

      {/* VISÃO DO PROFESSOR */}
      {isProfessor ? (
        <section style={sectionStyle}>
          <h2 style={{ fontSize: '2rem', color: '#0ea5e9', marginBottom: '20px' }}>
            📊 Gestão da Turma
          </h2>
          
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '30px' }}>
            {/* Card de Alunos */}
            <article 
              style={{ 
                flex: '1', minWidth: '300px', padding: '30px', 
                backgroundColor: '#f0f9ff', borderRadius: '15px', border: '3px solid #0ea5e9',
                textAlign: 'center' 
              }}
              onMouseEnter={() => falarGlobal(`Total de ${alunosVisuais.length} alunos com deficiência visual matriculados.`)}
            >
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Alunos Atendidos</h3>
              <p style={{ fontSize: '4rem', fontWeight: '900', color: '#0369a1', margin: '10px 0' }}>
                {alunosVisuais.length}
              </p>
              <p style={{ fontSize: '1.1rem', color: '#64748b' }}>
                Todos os alunos utilizam recursos de voz e audiodescrição.
              </p>
            </article>

            {/* Card de Mensagens */}
            <article 
              style={{ 
                flex: '1', minWidth: '300px', padding: '30px', 
                backgroundColor: mensagensNaoLidas > 0 ? '#fff1f2' : '#f0fdf4', 
                borderRadius: '15px', border: '3px solid',
                borderColor: mensagensNaoLidas > 0 ? '#f43f5e' : '#22c55e',
                textAlign: 'center' 
              }}
              onMouseEnter={() => falarGlobal(`Você tem ${mensagensNaoLidas} novas mensagens de alunos.`)}
            >
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Respostas Pendentes</h3>
              <p style={{ fontSize: '4rem', fontWeight: '900', margin: '10px 0', color: mensagensNaoLidas > 0 ? '#e11d48' : '#166534' }}>
                {mensagensNaoLidas}
              </p>
              <button 
                onClick={() => navigate('/mensagens')}
                style={{ padding: '10px 20px', borderRadius: '10px', border: 'none', backgroundColor: '#1e293b', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}
              >
                Abrir Mensagens
              </button>
            </article>
          </div>

          <div style={{ backgroundColor: '#fffbeb', padding: '25px', borderRadius: '15px', border: '3px solid #f59e0b' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '1.3rem', color: '#92400e' }}>💡 Dica de Acessibilidade:</h4>
            <p style={{ fontSize: '1.2rem', margin: 0 }}>
              Ao criar novas aulas, lembre-se de <strong>descrever detalhadamente</strong> todas as imagens no campo de "Conteúdo da Aula". Os alunos dependem dessa narração para o aprendizado.
            </p>
          </div>
        </section>

      ) : (
        /* VISÃO DO ALUNO (100% FOCO EM NAVEGAÇÃO SONORA) */
        <section style={{ ...sectionStyle, textAlign: 'center', border: '5px solid #0ea5e9' }}>
          <h2 style={{ fontSize: '2.2rem', color: '#0ea5e9', marginBottom: '30px' }}>
            Suas Aulas
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <button 
              onClick={() => navigate('/aulas')}
              onFocus={() => falarGlobal("Botão: Acessar Lista de Aulas e Matérias.")}
              onMouseEnter={() => falarGlobal("Acessar minhas aulas")}
              style={bigButtonStyle('#0ea5e9')}
              aria-label="Acessar lista de aulas"
            >
              📚 ENTRAR NAS AULAS
            </button>

            <button 
              onClick={() => navigate('/contato')}
              onFocus={() => falarGlobal("Botão: Falar com o suporte ou professor.")}
              onMouseEnter={() => falarGlobal("Falar com o professor")}
              style={bigButtonStyle('#1e293b')}
              aria-label="Pedir ajuda ao professor"
            >
              📞 PEDIR AJUDA
            </button>
          </div>

          <div style={{ marginTop: '40px', padding: '20px', borderTop: '2px solid #e2e8f0' }}>
            <p style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#64748b' }}>
              Dica: Use a tecla <kbd style={{ background: '#eee', padding: '2px 6px', borderRadius: '4px' }}>TAB</kbd> para pular entre os botões e <kbd style={{ background: '#eee', padding: '2px 6px', borderRadius: '4px' }}>ENTER</kbd> para selecionar.
            </p>
          </div>
        </section>
      )}
    </main>
  );
}

export default Inicio;