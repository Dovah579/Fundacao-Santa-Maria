import { useState, useEffect, useContext, useRef } from 'react'; 
import { useParams, useNavigate } from 'react-router-dom';
import Quiz from '../components/Quiz'; 
import { VozContext } from '../App'; 

// *PERFECT* 

function Aula() {
    const { id } = useParams(); 
    const navigate = useNavigate();
    const { falarGlobal } = useContext(VozContext);
    
    // Referência para o título para focar o leitor de tela ao entrar
    const tituloRef = useRef(null);

    const [perguntasFiltradas, setPerguntasFiltradas] = useState([]);
    const [tituloAula, setTituloAula] = useState('');
    const [carregando, setCarregando] = useState(true);

    // Recuperação segura do perfil do usuário
    const user = JSON.parse(localStorage.getItem('usuarioLogado')) || { 
        nome: "Estudante", 
        deficiencia: "nenhuma",
        cargo: "aluno" 
    };

    // Banco de dados estático para aulas fundamentais
    const bancoPadrao = {
        "Matemática": {
            geral: [
                { 
                    tipo: "multipla",
                    pergunta: "Se você somar 5 com 5 e depois adicionar 2, qual o resultado final?", 
                    opcoes: [
                        { texto: "Resultado 10", correta: false }, 
                        { texto: "Resultado 12", correta: true },
                        { texto: "Resultado 15", correta: false },
                        { texto: "Resultado 8", correta: false }
                    ] 
                },
                { 
                    tipo: "escrita",
                    pergunta: "Conte-nos uma situação do seu dia onde você usa números ou contas." 
                }
            ],
            visual: [
                { 
                    tipo: "multipla",
                    pergunta: "Imagine que você tem 3 maçãs. Se você ganhar mais 3, com quantas maçãs você fica no total?", 
                    opcoes: [
                        { texto: "3 maçãs", correta: false }, 
                        { texto: "6 maçãs", correta: true },
                        { texto: "9 maçãs", correta: false }
                    ] 
                }
            ]
        },
        "Português": {
            geral: [
                {
                    tipo: "multipla",
                    pergunta: "Qual palavra é o contrário de 'Alegre'?",
                    opcoes: [
                        { texto: "Feliz", correta: false }, 
                        { texto: "Triste", correta: true }, 
                        { texto: "Contente", correta: false }
                    ]
                }
            ],
            visual: [
                {
                    tipo: "escrita",
                    pergunta: "Descreva com palavras como você imagina a cor azul, baseando-se em sons ou sensações."
                }
            ]
        }
    };

    useEffect(() => {
        setCarregando(true);
        const materiasProfessor = JSON.parse(localStorage.getItem('materias')) || [];
        
        // Busca a matéria por ID único ou pelo Título (slug)
        const materiaEncontrada = materiasProfessor.find(m => 
            m.id.toString() === id || m.titulo.toLowerCase() === id.toLowerCase()
        );

        let perguntasFinais = [];

        if (materiaEncontrada) {
            setTituloAula(materiaEncontrada.titulo);
            
            // NORMALIZAÇÃO ROBUSTA: Transforma qualquer formato de questão no padrão aceito pelo Quiz
            perguntasFinais = materiaEncontrada.questoes.map(q => {
                if (q.tipo === 'escrita') {
                    return { 
                        tipo: 'escrita', 
                        pergunta: q.pergunta,
                        audioDescricao: q.audioDescricao || "Questão dissertativa." 
                    };
                }
                
                return {
                    tipo: 'multipla',
                    pergunta: q.pergunta,
                    opcoes: q.opcoes ? q.opcoes.map((opt, index) => ({
                        texto: typeof opt === 'string' ? opt : opt.texto,
                        correta: typeof opt === 'object' ? opt.correta : index === q.correta
                    })) : []
                };
            });

        } else if (bancoPadrao[id]) {
            setTituloAula(id);
            // Lógica de prioridade: Visual -> Geral
            perguntasFinais = user?.deficiencia === 'visual' ? bancoPadrao[id].visual : bancoPadrao[id].geral;
        }

        setPerguntasFiltradas(perguntasFinais);
        setCarregando(false);

        // Anúncio imediato da aula para o usuário cego
        if (perguntasFinais.length > 0) {
            falarGlobal(`Aula de ${materiaEncontrada ? materiaEncontrada.titulo : id} iniciada. Você tem ${perguntasFinais.length} atividades para realizar.`);
        } else {
            falarGlobal("Esta aula ainda não possui conteúdos adaptados para o seu perfil.");
        }

    }, [id, user?.deficiencia]);

    // Estilo para garantir ocupação de tela cheia sem barras laterais sobrando
    const containerStyle = {
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#f1f5f9',
        padding: '40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        boxSizing: 'border-box'
    };

    const cardAulaStyle = {
        width: '100%',
        maxWidth: '1200px', // Expandido para aproveitar monitores grandes
        backgroundColor: '#ffffff',
        borderRadius: '32px',
        border: '6px solid #0ea5e9',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        padding: '60px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: '40px'
    };

    if (carregando) return <div style={containerStyle}><h2>Carregando conteúdo acessível...</h2></div>;

    return (
        <main style={containerStyle} aria-labelledby="aula-titulo">
            
            {/* CABEÇALHO DA AULA - Alto Contraste */}
            <header style={{ width: '100%', maxWidth: '1200px', marginBottom: '50px', textAlign: 'left' }}>
                <h1 
                    id="aula-titulo"
                    ref={tituloRef}
                    style={{ 
                        fontSize: '3.5rem', 
                        color: '#1e293b', 
                        margin: 0, 
                        fontWeight: '900',
                        lineHeight: '1.2' 
                    }}
                >
                    Matéria: <span style={{ color: '#0ea5e9' }}>{tituloAula}</span>
                </h1>
                <div style={{ marginTop: '15px', display: 'flex', gap: '15px' }}>
                    <span style={{ 
                        backgroundColor: '#1e293b', 
                        color: '#f0f9ff', 
                        padding: '10px 25px', 
                        borderRadius: '15px',
                        fontSize: '1.2rem',
                        fontWeight: 'bold'
                    }}>
                        👤 Aluno(a): {user.nome}
                    </span>
                    <span style={{ 
                        backgroundColor: '#0ea5e9', 
                        color: '#ffffff', 
                        padding: '10px 25px', 
                        borderRadius: '15px',
                        fontSize: '1.2rem',
                        fontWeight: 'bold'
                    }}>
                        🎯 Perfil: {user.deficiencia.toUpperCase()}
                    </span>
                </div>
            </header>
            
            {/* ÁREA DE CONTEÚDO DINÂMICO */}
            <section style={cardAulaStyle}>
                {/* Detalhe estético de acessibilidade (Borda superior colorida) */}
                <div style={{ 
                    position: 'absolute', top: 0, left: 0, right: 0, height: '12px', 
                    backgroundColor: '#0ea5e9', borderTopLeftRadius: '25px', borderTopRightRadius: '25px' 
                }}></div>

                {perguntasFiltradas.length > 0 ? (
                    <Quiz 
                        perguntas={perguntasFiltradas} 
                        usuarioNome={user.nome} 
                        aulaTitulo={tituloAula} 
                    />
                ) : (
                    <div style={{ textAlign: 'center', padding: '50px' }}>
                        <h2 style={{ fontSize: '2.2rem', color: '#64748b' }}>
                            Ops! O professor ainda está preparando este material.
                        </h2>
                        <p style={{ fontSize: '1.4rem', color: '#94a3b8', marginBottom: '30px' }}>
                            Que tal explorar outras trilhas enquanto isso?
                        </p>
                        <button 
                            onClick={() => navigate('/aulas')} 
                            onFocus={() => falarGlobal("Botão para retornar à lista de matérias.")}
                            style={{ 
                                padding: '25px 50px', backgroundColor: '#0ea5e9', color: 'white', 
                                border: 'none', borderRadius: '20px', fontSize: '1.5rem', fontWeight: '900',
                                cursor: 'pointer', boxShadow: '0 10px 20px rgba(14, 165, 233, 0.3)'
                            }}
                        >
                            VOLTAR PARA MATÉRIAS
                        </button>
                    </div>
                )}
            </section>

            {/* BOTÃO DE SAÍDA - SEMPRE VISÍVEL E FÁCIL DE ACESSAR */}
            <footer style={{ marginTop: '60px', width: '100%', maxWidth: '1200px', display: 'flex', justifyContent: 'flex-start' }}>
                <button 
                    onClick={() => {
                        falarGlobal("Saindo da aula e retornando ao menu.");
                        navigate('/aulas');
                    }}
                    onFocus={() => falarGlobal("Botão: Sair da aula atual.")}
                    onMouseEnter={() => falarGlobal("Abandonar aula")}
                    style={{ 
                        padding: '20px 40px', 
                        fontSize: '1.3rem', 
                        backgroundColor: '#ffffff', 
                        color: '#e11d48', 
                        border: '4px solid #e11d48',
                        borderRadius: '20px', 
                        fontWeight: '900',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                    }}
                >
                    ⬅ SAIR DA AULA
                </button>
            </footer>
        </main>
    );
}

export default Aula;