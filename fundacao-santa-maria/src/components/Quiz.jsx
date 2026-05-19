import { useState, useEffect, useContext, useRef } from 'react';
import { VozContext } from '../App';

// *PERFECT*

function Quiz({ perguntas, usuarioNome, aulaTitulo }) {
  const [perguntaAtual, setPerguntaAtual] = useState(0);
  const [mostrarPontuacao, setMostrarPontuacao] = useState(false);
  const [pontos, setPontos] = useState(0);
  const [respondido, setRespondido] = useState(null); 
  const [textoResposta, setTextoResposta] = useState(""); 
  
  const { falarGlobal } = useContext(VozContext);
  const questao = perguntas[perguntaAtual];
  const totalPerguntas = perguntas.length;

  // Ref para o container da pergunta para forçar o foco e leitura automática
  const perguntaContainerRef = useRef(null);

  // Efeito: Anuncia a pergunta automaticamente ao mudar de índice
  useEffect(() => {
    if (!mostrarPontuacao && questao) {
      const anuncio = `Questão ${perguntaAtual + 1} de ${totalPerguntas}. Pergunta: ${questao.pergunta}`;
      falarGlobal(anuncio);
      
      // Move o foco para o topo da questão para usuários de leitor de tela
      if (perguntaContainerRef.current) {
        perguntaContainerRef.current.focus();
      }
    }
  }, [perguntaAtual, mostrarPontuacao]);

  // Cálculo do progresso (Visual e para leitores de tela)
  const progresso = ((perguntaAtual + 1) / totalPerguntas) * 100;

  /**
   * Lógica de Respostas de Múltipla Escolha
   */
  const responderMultipla = (correta, index) => {
    if (respondido !== null) return;
    setRespondido(index);

    if (correta) {
      setPontos(prev => prev + 1);
      falarGlobal("Resposta correta! Excelente trabalho.");
    } else {
      const corretaTexto = questao.opcoes.find(o => o.correta).texto;
      falarGlobal(`Não foi dessa vez. A alternativa correta era: ${corretaTexto}.`);
    }

    proximaQuestao();
  };

  /**
   * Lógica de Respostas Dissertativas (Escrita)
   */
  const enviarEscrita = () => {
    if (!textoResposta.trim()) {
      falarGlobal("Atenção: A caixa de resposta está vazia. Por favor, digite sua explicação antes de enviar.");
      return;
    }

    setRespondido('escrita');

    const novaMensagem = {
      id: Date.now(),
      aluno: usuarioNome || "Estudante",
      materia: aulaTitulo || "Matéria Geral",
      pergunta: questao.pergunta,
      resposta: textoResposta,
      data: new Date().toLocaleString(),
      lida: false
    };

    const mensagens = JSON.parse(localStorage.getItem('mensagens')) || [];
    mensagens.push(novaMensagem);
    localStorage.setItem('mensagens', JSON.stringify(mensagens));

    falarGlobal("Sua resposta foi enviada com sucesso para a correção do professor.");
    proximaQuestao();
  };

  /**
   * Transição suave entre questões
   */
  const proximaQuestao = () => {
    setTimeout(() => {
      if (perguntaAtual + 1 < totalPerguntas) {
        setPerguntaAtual(prev => prev + 1);
        setRespondido(null);
        setTextoResposta("");
      } else {
        setMostrarPontuacao(true);
        falarGlobal(`Parabéns, ${usuarioNome}! Você concluiu todas as atividades da aula ${aulaTitulo}.`);
      }
    }, 4000); // Tempo aumentado para o aluno ouvir o feedback antes da troca
  };

  // --- COMPONENTES DE ESTILO REUTILIZÁVEIS ---
  const containerStyle = {
    width: '100%',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    gap: '30px'
  };

  const progressBarStyle = {
    width: '100%',
    height: '25px',
    backgroundColor: '#e2e8f0',
    borderRadius: '50px',
    border: '3px solid #1e293b',
    overflow: 'hidden'
  };

  // --- TELA DE CONCLUSÃO (DASHBOARD FINAL) ---
  if (mostrarPontuacao) {
    return (
      <article style={{ textAlign: 'center', padding: '20px' }}>
        <header>
          <h2 style={{ fontSize: '3.5rem', color: '#059669', fontWeight: '900', margin: '0 0 20px 0' }}>
            🎉 Aula Concluída!
          </h2>
        </header>
        
        <section style={{ 
          backgroundColor: '#f8fafc', padding: '50px', borderRadius: '30px', 
          border: '5px solid #0ea5e9', display: 'inline-block', width: '100%' 
        }}>
          <p style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#1e293b' }}>Resumo do seu desempenho:</p>
          <div style={{ margin: '30px 0' }}>
            <span style={{ fontSize: '6rem', fontWeight: '900', color: '#0ea5e9' }}>{pontos}</span>
            <span style={{ fontSize: '2rem', color: '#64748b' }}> / {totalPerguntas}</span>
          </div>
          <p style={{ fontSize: '1.4rem', color: '#475569', lineHeight: '1.6' }}>
            {pontos === totalPerguntas ? "Desempenho perfeito! Você dominou o conteúdo." : "Ótimo esforço! Continue praticando para atingir a nota máxima."}
          </p>
        </section>

        <footer style={{ marginTop: '50px', display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <button 
            onClick={() => window.location.reload()}
            onFocus={() => falarGlobal("Botão: Refazer aula")}
            style={{ 
              padding: '25px 50px', fontSize: '1.6rem', fontWeight: '900', 
              backgroundColor: '#10b981', color: 'white', border: 'none', 
              borderRadius: '20px', cursor: 'pointer', boxShadow: '0 10px 0 #047857' 
            }}
          >
            🔄 REFAZER ATIVIDADES
          </button>
        </footer>
      </article>
    );
  }

  return (
    <section style={containerStyle}>
      
      {/* HEADER: Progresso e Contexto */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <span style={{ fontSize: '1.4rem', fontWeight: '900', color: '#1e293b' }}>
            PROGRESSO: {Math.round(progresso)}%
          </span>
          <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#64748b' }}>
            Atividade {perguntaAtual + 1} de {totalPerguntas}
          </span>
        </div>
        <div style={progressBarStyle} aria-hidden="true">
          <div style={{ 
            width: `${progresso}%`, height: '100%', backgroundColor: '#0ea5e9', 
            transition: 'width 0.8s ease-in-out' 
          }}></div>
        </div>
      </div>

      {/* ENUNCIADO: Foco do Usuário */}
      <div 
        ref={perguntaContainerRef}
        tabIndex="-1" // Permite focar via código para o leitor de tela iniciar a leitura
        style={{ 
          backgroundColor: '#1e293b', padding: '40px', borderRadius: '25px', 
          border: '5px solid #0ea5e9', outline: 'none' 
        }}
      >
        <h3 style={{ fontSize: '2.5rem', color: '#ffffff', margin: 0, lineHeight: '1.3' }}>
          {questao.pergunta}
        </h3>
        <button 
          onClick={() => falarGlobal(questao.pergunta)}
          aria-label="Ouvir pergunta novamente"
          style={{ 
            marginTop: '20px', padding: '10px 20px', backgroundColor: '#334155', 
            color: '#0ea5e9', border: '2px solid #0ea5e9', borderRadius: '10px', 
            cursor: 'pointer', fontWeight: 'bold' 
          }}
        >
          🔊 OUVIR NOVAMENTE
        </button>
      </div>

      {/* ÁREA DE RESPOSTAS */}
      <div style={{ marginTop: '20px' }}>
        {questao.tipo === 'escrita' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <label htmlFor="resposta-texto" style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#1e293b' }}>
              Sua resposta (Digite abaixo):
            </label>
            <textarea 
              id="resposta-texto"
              value={textoResposta}
              onChange={(e) => setTextoResposta(e.target.value)}
              disabled={respondido !== null}
              placeholder="Digite aqui sua explicação detalhada..."
              onFocus={() => falarGlobal("Campo de texto. Digite sua resposta.")}
              style={{ 
                width: '100%', minHeight: '250px', padding: '30px', fontSize: '1.6rem', 
                borderRadius: '20px', border: '5px solid #1e293b', backgroundColor: '#f8fafc',
                fontWeight: '600', color: '#0f172a', outline: 'none', transition: 'border-color 0.2s'
              }}
            />
            
            {!respondido ? (
              <button 
                onClick={enviarEscrita}
                onFocus={() => falarGlobal("Botão: Enviar resposta para o professor.")}
                style={{ 
                  padding: '30px', backgroundColor: '#f97316', color: 'white', 
                  borderRadius: '20px', fontSize: '1.8rem', border: 'none', 
                  fontWeight: '900', cursor: 'pointer', boxShadow: '0 10px 0 #c2410c' 
                }}
              >
                📤 ENVIAR MINHA RESPOSTA
              </button>
            ) : (
              <div style={{ 
                padding: '30px', backgroundColor: '#d1fae5', color: '#065f46', 
                borderRadius: '20px', textAlign: 'center', fontWeight: '900', 
                fontSize: '1.5rem', border: '4px solid #10b981' 
              }}>
                ✅ ENVIADO COM SUCESSO!
              </div>
            )}
          </div>
        ) : (
          /* ALTERNATIVAS DE MÚLTIPLA ESCOLHA */
          <div 
            role="radiogroup" 
            aria-label="Opções de resposta"
            style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}
          >
            {questao.opcoes.map((opcao, index) => {
              const isSelected = respondido === index;
              const mostrarResultado = respondido !== null;
              
              let borderColor = '#1e293b';
              let bgColor = '#ffffff';
              
              if (mostrarResultado) {
                if (opcao.correta) {
                  borderColor = '#10b981'; bgColor = '#ecfdf5';
                } else if (isSelected) {
                  borderColor = '#ef4444'; bgColor = '#fef2f2';
                } else {
                  borderColor = '#e2e8f0'; bgColor = '#f8fafc';
                }
              }

              return (
                <button
                  key={index}
                  disabled={mostrarResultado}
                  onClick={() => responderMultipla(opcao.correta, index)}
                  onFocus={() => !mostrarResultado && falarGlobal(`Opção ${index + 1}: ${opcao.texto}`)}
                  style={{
                    padding: '35px', fontSize: '1.8rem', backgroundColor: bgColor, 
                    border: `6px solid ${borderColor}`, borderRadius: '25px', 
                    textAlign: 'left', fontWeight: '800', cursor: mostrarResultado ? 'default' : 'pointer',
                    transition: 'all 0.2s', outline: 'none', position: 'relative'
                  }}
                >
                  <span style={{ color: borderColor, marginRight: '15px' }}>{index + 1}.</span>
                  {opcao.texto}
                  {mostrarResultado && opcao.correta && (
                    <span style={{ float: 'right' }}>✅</span>
                  )}
                  {mostrarResultado && isSelected && !opcao.correta && (
                    <span style={{ float: 'right' }}>❌</span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default Quiz;