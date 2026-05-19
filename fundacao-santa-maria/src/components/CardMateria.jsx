import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { VozContext } from '../App';

// *PERFECT*

function CardMateria({ materia, userCargo, onExcluir }) {
    const [focado, setFocado] = useState(false);
    const navigate = useNavigate();
    const { falarGlobal } = useContext(VozContext);

    if (!materia) return null;

    const getCorTema = (foco) => {
        switch(foco) {
            case 'visual': return { bg: '#fff7ed', border: '#9a3412', text: '#9a3412' }; // Laranja Queimado (Foco Visual)
            case 'auditiva': return { bg: '#f0fdf4', border: '#166534', text: '#166534' }; // Verde Escuro
            case 'intelectual': return { bg: '#eef2ff', border: '#3730a3', text: '#3730a3' }; // Índigo
            case 'fisica': return { bg: '#fff1f2', border: '#9f1239', text: '#9f1239' }; // Carmesim
            case 'multipla': return { bg: '#faf5ff', border: '#6b21a8', text: '#6b21a8' }; // Roxo Profundo
            default: return { bg: '#f0f9ff', border: '#075985', text: '#075985' }; // Azul Marinho
        }
    };

    const tema = getCorTema(materia.deficienciaAlvo || 'geral');

    // Função para narrar os detalhes completos do card
    const narrarConteudoCompleto = () => {
        const statusNotificacao = materia.progresso === 100 ? "Matéria concluída." : "";
        falarGlobal(`Matéria: ${materia.titulo}. ${materia.descricao || ''}. ${statusNotificacao} Clique para iniciar.`);
    };

    return (
        <article 
            aria-roledescription="card de matéria"
            onFocus={() => {
                setFocado(true);
                narrarConteudoCompleto();
            }}
            onBlur={() => setFocado(false)}
            onMouseEnter={() => {
                setFocado(true);
                falarGlobal(`Selecionado: ${materia.titulo}`);
            }}
            onMouseLeave={() => setFocado(false)}
            style={{ 
                backgroundColor: '#ffffff',
                borderRadius: '30px',
                padding: '35px',
                border: focado ? `6px solid ${tema.border}` : '6px solid #e2e8f0',
                boxShadow: focado ? '0 15px 40px rgba(0,0,0,0.2)' : '0 4px 10px rgba(0,0,0,0.05)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: focado ? 'scale(1.02)' : 'scale(1)',
                display: 'flex',
                flexDirection: 'column',
                minHeight: '450px', // Garante altura consistente no grid
                position: 'relative',
                cursor: 'pointer',
                width: '100%' // Ocupa todo o espaço da coluna do grid definido no Home.jsx
            }}
        >
            {/* Indicador Visual e Auditivo de Tipo de Conteúdo */}
            <header style={{ marginBottom: '20px' }}>
                <span style={{ 
                    backgroundColor: tema.bg, 
                    color: tema.text, 
                    padding: '10px 20px', 
                    borderRadius: '50px', 
                    fontSize: '1.1rem', 
                    fontWeight: '900', 
                    border: `3px solid ${tema.border}`,
                    textTransform: 'uppercase',
                    display: 'inline-block'
                }}>
                    {materia.deficienciaAlvo === 'visual' ? '👁️ Adaptado para Visão' : `🎯 Foco: ${materia.deficienciaAlvo}`}
                </span>
            </header>

            {/* Título Monumental para Baixa Visão */}
            <h2 style={{ 
                color: '#0f172a', 
                fontSize: '2.4rem', 
                margin: '0 0 15px 0', 
                fontWeight: '900',
                lineHeight: '1.1'
            }}>
                {materia.titulo}
            </h2>
            
            {/* Descrição com contraste máximo */}
            <p style={{ 
                color: '#334155', 
                fontSize: '1.3rem', 
                flexGrow: 1, 
                marginBottom: '30px', 
                lineHeight: '1.6',
                fontWeight: '500' 
            }}>
                {materia.descricao || "Esta matéria contém recursos de áudio e narração completa para o seu aprendizado."}
            </p>

            {/* Área de Ação Principal */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                
                <button 
                    onClick={() => {
                        falarGlobal(`Abrindo ${materia.titulo}. Aguarde.`);
                        navigate(`/aula/${materia.id}`);
                    }}
                    aria-label={`Entrar na aula de ${materia.titulo}`}
                    style={{ 
                        width: '100%', 
                        padding: '25px', 
                        backgroundColor: tema.border, 
                        color: '#ffffff', 
                        border: 'none', 
                        borderRadius: '20px', 
                        cursor: 'pointer', 
                        fontWeight: '900', 
                        fontSize: '1.6rem', 
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        boxShadow: '0 8px 0 #00000020'
                    }}
                >
                    ESTUDAR AGORA
                </button>

                {/* Painel Administrativo com botões bem separados */}
                {userCargo === 'professor' && (
                    <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
                        <button 
                            onClick={(e) => { e.stopPropagation(); navigate(`/editar-materia/${materia.id}`); }}
                            onFocus={() => falarGlobal("Botão Editar")}
                            style={{ 
                                flex: 1, 
                                padding: '15px', 
                                backgroundColor: '#1e293b', 
                                color: 'white', 
                                border: '3px solid #ffffff', 
                                borderRadius: '15px', 
                                fontWeight: 'bold',
                                fontSize: '1.1rem'
                            }}
                        >
                            ⚙️ EDITAR
                        </button>
                        <button 
                            onClick={(e) => { e.stopPropagation(); onExcluir && onExcluir(materia.id, materia.titulo); }}
                            onFocus={() => falarGlobal("Botão Excluir")}
                            style={{ 
                                flex: 1, 
                                padding: '15px', 
                                backgroundColor: '#9f1239', 
                                color: 'white', 
                                border: '3px solid #ffffff', 
                                borderRadius: '15px', 
                                fontWeight: 'bold',
                                fontSize: '1.1rem'
                            }}
                        >
                            🗑️ EXCLUIR
                        </button>
                    </div>
                )}
            </div>

            {/* Badge de "Concluído" sonora para o aluno */}
            {materia.progresso === 100 && (
                <div style={{
                    position: 'absolute',
                    top: '-15px',
                    right: '20px',
                    backgroundColor: '#22c55e',
                    color: 'white',
                    padding: '8px 20px',
                    borderRadius: '12px',
                    fontWeight: '900',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                    border: '3px solid white'
                }}>
                    CONCLUÍDO ✅
                </div>
            )}
        </article>
    );
}

export default CardMateria;