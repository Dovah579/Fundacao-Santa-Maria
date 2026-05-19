import { useContext } from 'react'; // Adicionado useContext
import { Link, useNavigate } from 'react-router-dom'; 
import { VozContext } from '../App'; // Importando o contexto

function Cabecalho({ user, setLogoff }) { 
    const navigate = useNavigate(); 
    
    // Puxando a função de fala global
    const { falarGlobal } = useContext(VozContext);

    // Função para deslogar
    const handleSair = () => {
        falarGlobal("Saindo do sistema.");
        setLogoff(); // Limpa o estado e o localStorage 
        navigate('/login'); // Redireciona
    };

    const headerStyle = {
        backgroundColor: '#004a99',
        color: 'white',
        padding: '20px',
        textAlign: 'center'
    };

    const navStyle = {
        marginTop: '10px',
        display: 'flex',
        justifyContent: 'center',
        gap: '20px',
        listStyle: 'none',
        padding: 0,
        alignItems: 'center', 
        flexWrap: 'wrap' 
    };

    const linkStyle = {
        color: 'white',
        textDecoration: 'none',
        fontWeight: 'bold',
        fontSize: '1.2rem',
        padding: '5px 10px',
        borderRadius: '5px'
    };

    // Estilo específico para o botão de sair 
    const botaoSairStyle = {
        ...linkStyle,
        backgroundColor: '#cc0000',
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'inherit' // Mantém a fonte igual aos links
    };

    return (
        <header 
            style={headerStyle} 
            role="banner"
            onMouseEnter={() => falarGlobal(`Menu principal. Você está logado como ${user?.nome}. Abaixo do título, links para navegação.`)}
        >
            <h1>Fundação Santa Maria</h1>
            <nav aria-label="Menu Principal">
                <ul style={navStyle}>
                    <li>
                        <Link 
                            to="/" 
                            style={linkStyle}
                            onMouseEnter={() => falarGlobal("Link para a página inicial com suas notas")}
                            onFocus={() => falarGlobal("Link para a página inicial com suas notas")}
                            aria-label="Ir para a página inicial"
                        >
                            Início
                        </Link>
                    </li>
                    <li>
                        <Link 
                            to="/aulas" 
                            style={linkStyle}
                            onMouseEnter={() => falarGlobal("Link para ver todas as matérias disponíveis")}
                            onFocus={() => falarGlobal("Link para ver todas as matérias disponíveis")}
                            aria-label="Ir para a lista de aulas"
                        >
                            Aulas
                        </Link>
                    </li>
                    <li>
                        <Link 
                            to="/contato" 
                            style={linkStyle}
                            onMouseEnter={() => falarGlobal("Link para a página de contato e ajuda")}
                            onFocus={() => falarGlobal("Link para a página de contato e ajuda")}
                            aria-label="Ir para a página de contato"
                        >
                            Contato
                        </Link>
                    </li>
                    {/* Item de lista para Sair */}
                    <li>
                        <button 
                            onClick={handleSair}
                            style={botaoSairStyle}
                            onMouseEnter={() => falarGlobal("Botão para sair da conta e voltar ao login")}
                            onFocus={() => falarGlobal("Botão para sair da conta e voltar ao login")}
                            aria-label="Sair da conta"
                        >
                            Sair
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Cabecalho;