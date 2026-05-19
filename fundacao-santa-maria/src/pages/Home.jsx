import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { VozContext } from '../App'; 
import CardMateria from '../components/CardMateria'; 

// *PERFECT*

function Home({ user }) {
  const [materias, setMaterias] = useState([]);
  const [busca, setBusca] = useState(''); 
  const navigate = useNavigate();
  const { falarGlobal } = useContext(VozContext);

  const carregarMaterias = () => {
    const salvas = JSON.parse(localStorage.getItem('materias')) || [];
    
    if (user.cargo === 'professor') {
      const minhasMaterias = salvas.filter(m => m.professorEmail === user.email);
      setMaterias(minhasMaterias);
    } else {
      const filtradasParaAluno = salvas.filter(m => 
        m.deficienciaAlvo === user.deficiencia || 
        m.deficienciaAlvo === 'nenhuma' ||
        m.deficienciaAlvo === 'visual'
      );
      setMaterias(filtradasParaAluno);
    }
  };

  useEffect(() => {
    carregarMaterias();
    falarGlobal("Página Trilhas de Estudo carregada. Use a barra de busca ou navegue pelas matérias abaixo.");
  }, [user]);

  const excluirMateria = (id, titulo) => {
    falarGlobal(`Atenção. Você está excluindo a matéria: ${titulo}.`);
    
    if (window.confirm(`Confirmar exclusão da matéria "${titulo}"?`)) {
      const salvas = JSON.parse(localStorage.getItem('materias')) || [];
      const listaAtualizada = salvas.filter(m => m.id !== id);
      localStorage.setItem('materias', JSON.stringify(listaAtualizada));
      carregarMaterias();
      falarGlobal("Matéria removida permanentemente.");
    } else {
      falarGlobal("Exclusão cancelada.");
    }
  };

  const materiasFiltradas = materias.filter(m => 
    m.titulo.toLowerCase().includes(busca.toLowerCase()) || 
    (m.descricao && m.descricao.toLowerCase().includes(busca.toLowerCase()))
  );

  return (
    <main style={{ 
      padding: '40px', 
      width: '100%', 
      maxWidth: '100vw', 
      margin: '0', 
      boxSizing: 'border-box', 
      backgroundColor: '#ffffff', 
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }}>
      
      <header style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '30px', 
        marginBottom: '50px',
        borderBottom: '4px solid #f1f5f9',
        paddingBottom: '30px',
        width: '100%'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <h1 style={{ color: '#0f172a', fontSize: '3.5rem', margin: 0, fontWeight: '900', letterSpacing: '-1px' }}>
              📚 {user.cargo === 'professor' ? 'Minhas Matérias' : 'Trilhas de Estudo'}
            </h1>
            <p style={{ color: '#475569', fontSize: '1.5rem', fontWeight: '600', margin: '10px 0 0 0' }}>
              {user.cargo === 'professor' 
                ? `Bem-vindo, Prof. ${user.nome}. Gerencie seus conteúdos abaixo.` 
                : 'Explore as matérias adaptadas disponíveis para você.'}
            </p>
          </div>
          
          {user.cargo === 'professor' && (
            <button 
              onClick={() => navigate('/criar-materia')}
              onFocus={() => falarGlobal("Botão: Criar uma nova matéria")}
              onMouseEnter={() => falarGlobal("Criar nova matéria")}
              style={{ 
                padding: '25px 45px', 
                backgroundColor: '#059669', 
                color: 'white', 
                border: 'none', 
                borderRadius: '25px', 
                cursor: 'pointer', 
                fontWeight: '900', 
                fontSize: '1.5rem', 
                boxShadow: '0 12px 24px rgba(5, 150, 105, 0.3)',
                outline: 'none',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              ➕ CRIAR MATÉRIA
            </button>
          )}
        </div>

        <div style={{ width: '100%', maxWidth: '900px', position: 'relative' }}>
          <label htmlFor="busca-input" style={{ display: 'block', marginBottom: '15px', fontWeight: '800', fontSize: '1.3rem', color: '#1e293b' }}>
            {user.cargo === 'professor' ? 'Localizar em meus conteúdos:' : 'O que você deseja aprender hoje?'}
          </label>
          <div style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: '25px', top: '50%', transform: 'translateY(-50%)', fontSize: '1.8rem' }}>🔍</span>
            <input 
              id="busca-input"
              type="text" 
              placeholder="Digite o nome da matéria ou assunto..." 
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              onFocus={() => falarGlobal("Campo de busca. Digite para filtrar os resultados.")}
              style={{ 
                width: '100%', 
                padding: '25px 30px 25px 70px', 
                fontSize: '1.6rem', 
                borderRadius: '25px', 
                border: '5px solid #1e293b', 
                backgroundColor: '#f8fafc',
                fontWeight: '700',
                outline: 'none',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
              }}
            />
          </div>
        </div>
      </header>

      <section aria-live="polite" style={{ flex: 1, width: '100%' }}>
        {materiasFiltradas.length > 0 && (
          <p style={{ fontSize: '1.4rem', color: '#64748b', marginBottom: '30px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' }}>
            📌 {materiasFiltradas.length} {materiasFiltradas.length === 1 ? 'Matéria encontrada' : 'Matérias encontradas'}
          </p>
        )}

        {materiasFiltradas.length > 0 ? (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(450px, 1fr))', 
            gap: '40px',
            width: '100%'
          }}>
            {materiasFiltradas.map(materia => (
              <CardMateria 
                key={materia.id} 
                materia={materia} 
                userCargo={user.cargo} 
                onExcluir={excluirMateria} 
              />
            ))}
          </div>
        ) : (
          <div style={{ 
            textAlign: 'center', 
            padding: '120px 40px', 
            backgroundColor: '#f8fafc', 
            borderRadius: '40px', 
            border: '6px dashed #cbd5e1',
            width: '100%',
            boxSizing: 'border-box'
          }}>
            <h2 style={{ color: '#475569', fontSize: '3rem', fontWeight: '900', marginBottom: '20px' }}>
              {busca !== '' 
                ? "Nenhum resultado para esta busca." 
                : user.cargo === 'professor' 
                  ? "Você ainda não criou nenhuma matéria." 
                  : "Nenhuma matéria disponível para seu perfil no momento."}
            </h2>
            <p style={{ fontSize: '1.6rem', color: '#64748b', fontWeight: '500' }}>
              {user.cargo === 'professor' 
                ? "Clique no botão 'Criar Matéria' no topo para começar a produzir conteúdo." 
                : "Tente novamente mais tarde ou ajuste sua busca."}
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;