import { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { VozContext } from '../App';

// *PERFECT*

function CriarMateria() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const { falarGlobal } = useContext(VozContext);

  const user = JSON.parse(localStorage.getItem('usuarioLogado'));

  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState(''); 
  const [deficienciaAlvo, setDeficienciaAlvo] = useState('nenhuma');
  const [questoes, setQuestoes] = useState([]);
  
  const [perguntaAtual, setPerguntaAtual] = useState('');
  const [tipoPergunta, setTipoPergunta] = useState('multipla'); 
  const [respostas, setRespostas] = useState(['', '', '', '']); 
  const [correta, setCorreta] = useState(0);

  useEffect(() => {
    if (id) {
      const materiasSalvas = JSON.parse(localStorage.getItem('materias')) || [];
      const materiaParaEditar = materiasSalvas.find(m => m.id.toString() === id);
      
      if (materiaParaEditar) {
        if (materiaParaEditar.professorEmail !== user.email) {
          falarGlobal("Acesso negado. Você não é o proprietário desta matéria.");
          navigate('/aulas');
          return;
        }
        setTitulo(materiaParaEditar.titulo || '');
        setDescricao(materiaParaEditar.descricao || '');
        setDeficienciaAlvo(materiaParaEditar.deficienciaAlvo || 'nenhuma');
        setQuestoes(materiaParaEditar.questoes || []);
      }
    }
    falarGlobal(id ? "Editando matéria existente" : "Criando nova matéria. Preencha os campos abaixo.");
  }, [id]);

  const adicionarAlternativa = () => {
    if (respostas.length < 5) {
      setRespostas([...respostas, '']);
      falarGlobal("Nova alternativa adicionada");
    } else {
      falarGlobal("Limite de 5 alternativas atingido.");
    }
  };

  const removerAlternativa = (indexParaRemover) => {
    if (respostas.length > 2) {
      const novasRespostas = respostas.filter((_, index) => index !== indexParaRemover);
      setRespostas(novasRespostas);
      if (correta === indexParaRemover) setCorreta(0);
      else if (correta > indexParaRemover) setCorreta(correta - 1);
      falarGlobal("Alternativa removida");
    }
  };

  const adicionarQuestao = () => {
    if (!perguntaAtual.trim()) {
      falarGlobal("Por favor, digite o enunciado da pergunta.");
      return;
    }
    
    let novaQuestao;
    if (tipoPergunta === 'multipla') {
      if (respostas.some(r => !r.trim())) {
        falarGlobal("Preencha todas as alternativas antes de salvar.");
        return;
      }
      novaQuestao = { tipo: 'multipla', pergunta: perguntaAtual, opcoes: [...respostas], correta };
    } else {
      novaQuestao = { tipo: 'escrita', pergunta: perguntaAtual };
    }

    setQuestoes([...questoes, novaQuestao]);
    setPerguntaAtual('');
    setRespostas(['', '', '', '']); 
    setCorreta(0);
    falarGlobal("Questão adicionada à lista.");
  };

  const removerQuestao = (indexParaRemover) => {
    setQuestoes(questoes.filter((_, index) => index !== indexParaRemover));
    falarGlobal("Questão removida.");
  };

  const salvarMateria = () => {
    if (!titulo.trim() || questoes.length === 0) {
      falarGlobal("Erro ao salvar. A matéria precisa de um título e ao menos uma pergunta.");
      return;
    }

    let materiasSalvas = JSON.parse(localStorage.getItem('materias')) || [];
    const dadosMateria = { 
      titulo, 
      descricao, 
      deficienciaAlvo, 
      questoes,
      professorEmail: user.email,
      professorNome: user.nome
    };

    if (id) {
      materiasSalvas = materiasSalvas.map(m => 
        m.id.toString() === id ? { ...m, ...dadosMateria } : m
      );
    } else {
      materiasSalvas.push({ id: Date.now().toString(), ...dadosMateria });
    }

    localStorage.setItem('materias', JSON.stringify(materiasSalvas));
    falarGlobal("Matéria salva com sucesso no seu perfil.");
    navigate('/aulas'); 
  };

  const cardStyle = { 
    backgroundColor: '#ffffff', 
    padding: '40px', 
    borderRadius: '30px', 
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)', 
    marginBottom: '40px',
    border: '4px solid #e2e8f0'
  };

  const inputStyle = { 
    width: '100%', 
    padding: '20px', 
    borderRadius: '15px', 
    border: '3px solid #cbd5e1', 
    fontSize: '1.2rem', 
    marginBottom: '20px', 
    outline: 'none', 
    boxSizing: 'border-box',
    fontWeight: '600'
  };

  return (
    <main style={{ padding: '60px 20px', maxWidth: '1100px', margin: '0 auto', minHeight: '100vh' }}>
      
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' }}>
        <div>
          <h1 style={{ color: '#1e293b', fontSize: '3.5rem', margin: 0, fontWeight: '900' }}>
            {id ? "⚙️ Editar Conteúdo" : "✨ Nova Matéria"}
          </h1>
          <p style={{ fontSize: '1.3rem', color: '#64748b', fontWeight: 'bold' }}>Professor: {user.nome}</p>
        </div>
        <button 
          onClick={() => navigate('/aulas')} 
          style={{ padding: '15px 30px', backgroundColor: '#1e293b', color: 'white', border: 'none', borderRadius: '15px', cursor: 'pointer', fontWeight: '900', fontSize: '1.1rem' }}
        >
          CANCELAR
        </button>
      </header>
      
      <section style={cardStyle}>
        <h2 style={{ color: '#0ea5e9', fontSize: '2rem', marginBottom: '30px', fontWeight: '900', borderLeft: '10px solid #0ea5e9', paddingLeft: '20px' }}>
          1. Configurações da Trilha
        </h2>
        
        <label style={{ display: 'block', fontWeight: '900', fontSize: '1.3rem', marginBottom: '10px' }}>Título da Aula</label>
        <input style={inputStyle} value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ex: Adição e Subtração Básica" />

        <label style={{ display: 'block', fontWeight: '900', fontSize: '1.3rem', marginBottom: '10px' }}>Descrição para o Aluno</label>
        <textarea 
          style={{ ...inputStyle, minHeight: '120px' }} 
          value={descricao} onChange={(e) => setDescricao(e.target.value)} 
          placeholder="O que o aluno aprenderá nesta aula?"
        />

        <label style={{ display: 'block', fontWeight: '900', fontSize: '1.3rem', marginBottom: '10px' }}>Perfil de Acessibilidade</label>
        <select style={{ ...inputStyle, cursor: 'pointer' }} value={deficienciaAlvo} onChange={(e) => setDeficienciaAlvo(e.target.value)}>
          <option value="nenhuma">Padrão (Geral)</option>
          <option value="visual">Adaptado: Deficiência Visual</option>
          <option value="intelectual">Adaptado: Deficiência Intelectual</option>
          <option value="auditiva">Adaptado: Deficiência Auditiva</option>
          <option value="multipla">Adaptado: Múltiplas Deficiências</option>
        </select>
      </section>

      <section style={{ ...cardStyle, borderColor: '#f97316', backgroundColor: '#fffaf5' }}>
        <h2 style={{ color: '#f97316', fontSize: '2rem', marginBottom: '30px', fontWeight: '900', borderLeft: '10px solid #f97316', paddingLeft: '20px' }}>
          2. Criador de Atividades
        </h2>
        
        <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
          <button
            onClick={() => { setTipoPergunta('multipla'); falarGlobal("Modo múltipla escolha"); }}
            style={{ flex: 1, padding: '20px', backgroundColor: tipoPergunta === 'multipla' ? '#f97316' : 'white', color: tipoPergunta === 'multipla' ? 'white' : '#f97316', border: '4px solid #f97316', borderRadius: '20px', cursor: 'pointer', fontWeight: '900', fontSize: '1.2rem' }}
          >
            🔘 Múltipla Escolha
          </button>
          <button
            onClick={() => { setTipoPergunta('escrita'); falarGlobal("Modo dissertativo"); }}
            style={{ flex: 1, padding: '20px', backgroundColor: tipoPergunta === 'escrita' ? '#f97316' : 'white', color: tipoPergunta === 'escrita' ? 'white' : '#f97316', border: '4px solid #f97316', borderRadius: '20px', cursor: 'pointer', fontWeight: '900', fontSize: '1.2rem' }}
          >
            ✍️ Resposta Escrita
          </button>
        </div>

        <label style={{ display: 'block', fontWeight: '900', fontSize: '1.3rem', marginBottom: '10px' }}>Pergunta</label>
        <input style={{ ...inputStyle, borderColor: '#fdba74' }} value={perguntaAtual} onChange={(e) => setPerguntaAtual(e.target.value)} placeholder="Digite o enunciado aqui..." />

        {tipoPergunta === 'multipla' ? (
          <div>
            <p style={{ fontWeight: '800', color: '#c2410c' }}>Defina as alternativas e marque a correta:</p>
            {respostas.map((resposta, index) => (
              <div key={index} style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '15px' }}>
                <input 
                  type="radio" name="correta" checked={correta === index} onChange={() => setCorreta(index)} 
                  style={{ width: '35px', height: '35px', cursor: 'pointer', accentColor: '#10b981' }}
                />
                <input 
                  style={{ flex: 1, padding: '18px', borderRadius: '15px', border: correta === index ? '4px solid #10b981' : '2px solid #ccc', outline: 'none', fontSize: '1.1rem' }} 
                  value={resposta} onChange={(e) => { const novas = [...respostas]; novas[index] = e.target.value; setRespostas(novas); }}
                  placeholder={`Opção ${index + 1}`}
                />
                <button onClick={() => removerAlternativa(index)} style={{ padding: '15px', backgroundColor: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>Excluir</button>
              </div>
            ))}
            <button onClick={adicionarAlternativa} style={{ padding: '12px 25px', backgroundColor: '#1e293b', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>+ Adicionar Alternativa</button>
          </div>
        ) : (
          <div style={{ padding: '30px', backgroundColor: 'white', borderRadius: '20px', border: '4px dashed #f97316', textAlign: 'center' }}>
            <p style={{ fontSize: '1.3rem', color: '#c2410c', fontWeight: '800' }}>Atividade Dissertativa</p>
            <p style={{ color: '#64748b' }}>O aluno terá um campo de texto e a resposta será enviada para sua caixa de entrada.</p>
          </div>
        )}

        <button 
          onClick={adicionarQuestao} 
          style={{ width: '100%', padding: '25px', marginTop: '40px', backgroundColor: '#f97316', color: 'white', fontWeight: '900', fontSize: '1.4rem', border: 'none', borderRadius: '20px', cursor: 'pointer', boxShadow: '0 8px 0 #c2410c' }}
        >
          ADICIONAR ESTA QUESTÃO
        </button>
      </section>

      {questoes.length > 0 && (
        <section style={cardStyle}>
          <h2 style={{ color: '#10b981', fontSize: '2rem', marginBottom: '30px', fontWeight: '900', borderLeft: '10px solid #10b981', paddingLeft: '20px' }}>
            3. Resumo da Aula ({questoes.length} Itens)
          </h2>
          {questoes.map((q, index) => (
            <div key={index} style={{ padding: '25px', border: '3px solid #f1f5f9', borderRadius: '20px', marginBottom: '20px', backgroundColor: '#f8fafc', position: 'relative' }}>
              <span style={{ backgroundColor: '#1e293b', color: 'white', padding: '5px 15px', borderRadius: '10px', fontSize: '0.9rem', fontWeight: 'bold' }}>Questão {index + 1}</span>
              <h3 style={{ margin: '15px 0', fontSize: '1.5rem' }}>{q.pergunta}</h3>
              {q.tipo === 'multipla' ? (
                <div style={{ display: 'grid', gap: '10px' }}>
                  {q.opcoes.map((opt, i) => (
                    <div key={i} style={{ padding: '10px 15px', backgroundColor: q.correta === i ? '#d1fae5' : 'white', borderRadius: '10px', border: '1px solid #e2e8f0', color: q.correta === i ? '#065f46' : '#475569', fontWeight: q.correta === i ? 'bold' : 'normal' }}>
                      {q.correta === i ? "✅" : "⚪"} {opt}
                    </div>
                  ))}
                </div>
              ) : <p style={{ color: '#f97316', fontWeight: 'bold' }}>✍️ Resposta Dissertativa</p>}
              <button onClick={() => removerQuestao(index)} style={{ position: 'absolute', top: '25px', right: '25px', color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer', fontWeight: '900' }}>Remover</button>
            </div>
          ))}
        </section>
      )}

      <button 
        onClick={salvarMateria}
        style={{ width: '100%', padding: '35px', backgroundColor: '#0ea5e9', color: 'white', fontWeight: '900', fontSize: '2rem', border: 'none', borderRadius: '25px', cursor: 'pointer', boxShadow: '0 12px 0 #0369a1', marginBottom: '100px' }}
      >
        {id ? "💾 SALVAR ALTERAÇÕES" : "🚀 FINALIZAR E PUBLICAR"}
      </button>

    </main>
  );
}

export default CriarMateria;