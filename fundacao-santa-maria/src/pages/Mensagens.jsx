import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { VozContext } from '../App';

function Mensagens() {
  const [mensagens, setMensagens] = useState([]);
  const { falarGlobal } = useContext(VozContext);
  const navigate = useNavigate();

  // Carrega as mensagens do LocalStorage
  useEffect(() => {
    const mensagensSalvas = JSON.parse(localStorage.getItem('mensagens')) || [];
    // Ordena para as mais recentes aparecerem primeiro
    setMensagens(mensagensSalvas.sort((a, b) => b.id - a.id));
  }, []);

  // Função para excluir uma mensagem
  const excluirMensagem = (id) => {
    const novasMensagens = mensagens.filter(m => m.id !== id);
    setMensagens(novasMensagens);
    localStorage.setItem('mensagens', JSON.stringify(novasMensagens));
    falarGlobal("Mensagem removida da caixa de entrada.");
  };

  // Função para marcar como lida/não lida
  const alternarLida = (id) => {
    const novasMensagens = mensagens.map(m => {
      if (m.id === id) return { ...m, lida: !m.lida };
      return m;
    });
    setMensagens(novasMensagens);
    localStorage.setItem('mensagens', JSON.stringify(novasMensagens));
  };

  // ESTILO DINÂMICO DOS CARDS (Lida vs Não Lida)
  const cardStyle = (lida) => ({
    backgroundColor: lida ? '#f8fafc' : '#ffffff',
    border: lida ? '2px solid #e2e8f0' : '3px solid #0ea5e9',
    padding: '30px',
    borderRadius: '20px',
    marginBottom: '25px',
    boxShadow: lida ? 'none' : '0 10px 25px rgba(14, 165, 233, 0.15)',
    transition: 'all 0.3s ease',
    opacity: lida ? 0.85 : 1,
    position: 'relative',
    overflow: 'hidden'
  });

  return (
    <main style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto', backgroundColor: '#f1f5f9', minHeight: '100vh', boxSizing: 'border-box' }}>
      
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h2 style={{ color: '#0f172a', fontSize: '2.8rem', margin: '0 0 10px 0', fontWeight: '900' }}>
            📩 Caixa de Respostas
          </h2>
          <p style={{ color: '#64748b', fontSize: '1.2rem', margin: 0 }}>
            Aqui você corrige as questões dissertativas enviadas pelos alunos.
          </p>
        </div>
        <button 
          onClick={() => navigate('/inicio')} // Ou a rota principal do seu painel
          style={{ padding: '15px 25px', backgroundColor: '#475569', color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
          onMouseEnter={() => falarGlobal("Voltar ao painel principal")}
        >
          ⬅ Voltar ao Painel
        </button>
      </header>

      {mensagens.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: 'white', borderRadius: '20px', border: '2px dashed #cbd5e1' }}>
          <h3 style={{ fontSize: '2rem', color: '#64748b', margin: '0 0 15px 0' }}>Sua caixa de entrada está vazia! 📭</h3>
          <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>Nenhum aluno enviou respostas escritas ainda.</p>
        </div>
      ) : (
        <section>
          {mensagens.map((m) => (
            <div key={m.id} style={cardStyle(m.lida)}>
              
              {/* Etiqueta de "NOVA" para mensagens não lidas */}
              {!m.lida && (
                <div style={{ position: 'absolute', top: '20px', right: '-35px', backgroundColor: '#ef4444', color: 'white', padding: '5px 40px', transform: 'rotate(45deg)', fontWeight: 'bold', fontSize: '0.9rem', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
                  NOVA
                </div>
              )}

              {/* Cabeçalho do Card */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '2px solid #f1f5f9', paddingBottom: '15px' }}>
                <span style={{ fontWeight: '900', color: m.lida ? '#64748b' : '#0f172a', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  👤 {m.aluno}
                </span>
                <span style={{ fontSize: '1rem', color: '#94a3b8', fontWeight: 'bold' }}>{m.data}</span>
              </div>

              {/* Corpo do Card (Contexto) */}
              <div style={{ marginBottom: '20px', backgroundColor: '#f8fafc', padding: '15px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <p style={{ margin: '0 0 8px 0', fontSize: '1.1rem', color: '#475569' }}>
                  <span style={{ fontWeight: 'bold', color: '#0284c7' }}>📚 Matéria:</span> {m.materia}
                </p>
                <p style={{ margin: 0, fontSize: '1.2rem', color: '#334155', fontWeight: '500' }}>
                  <span style={{ fontWeight: 'bold', color: '#f97316' }}>❓ Pergunta:</span> {m.pergunta}
                </p>
              </div>

              {/* A Resposta do Aluno em Destaque */}
              <div style={{ marginBottom: '10px' }}>
                <span style={{ fontWeight: 'bold', color: '#10b981', fontSize: '1.1rem', marginLeft: '5px' }}>Resposta Escrita:</span>
                <blockquote style={{ 
                  backgroundColor: m.lida ? '#f1f5f9' : '#f0fdf4', 
                  padding: '25px', 
                  borderRadius: '15px', 
                  margin: '10px 0 25px 0', 
                  borderLeft: `6px solid ${m.lida ? '#cbd5e1' : '#10b981'}`,
                  fontSize: '1.4rem',
                  color: '#0f172a',
                  lineHeight: '1.6',
                  fontStyle: 'italic',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
                }}>
                  "{m.resposta}"
                </blockquote>
              </div>

              {/* Botões de Ação */}
              <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                <button 
                  onClick={() => alternarLida(m.id)}
                  onMouseEnter={() => falarGlobal(m.lida ? "Marcar como não lida" : "Marcar como lida")}
                  style={{ 
                    padding: '12px 20px', borderRadius: '10px', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s',
                    border: m.lida ? '2px solid #94a3b8' : 'none', 
                    backgroundColor: m.lida ? 'transparent' : '#10b981', 
                    color: m.lida ? '#64748b' : 'white'
                  }}
                >
                  {m.lida ? '📬 Marcar como Não Lida' : '✅ Concluir Correção'}
                </button>

                <button 
                   onClick={() => falarGlobal(`O aluno ${m.aluno} respondeu: ${m.resposta}`)}
                   style={{ padding: '12px 20px', borderRadius: '10px', border: '2px solid #0ea5e9', backgroundColor: '#f0f9ff', color: '#0284c7', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem', transition: 'all 0.2s' }}
                   onMouseEnter={(e) => e.target.style.backgroundColor = '#e0f2fe'}
                   onMouseLeave={(e) => e.target.style.backgroundColor = '#f0f9ff'}
                >
                  🔊 Ouvir Resposta
                </button>

                <button 
                  onClick={() => {
                    if(window.confirm("Tem certeza que deseja apagar esta resposta?")) {
                      excluirMensagem(m.id);
                    }
                  }}
                  onMouseEnter={() => falarGlobal("Excluir mensagem permanentemente")}
                  style={{ padding: '12px 20px', borderRadius: '10px', border: 'none', backgroundColor: '#ef4444', color: 'white', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem', marginLeft: 'auto' }}
                >
                  🗑️ Excluir
                </button>
              </div>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}

export default Mensagens;