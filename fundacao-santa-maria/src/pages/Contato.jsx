import { useEffect, useContext } from 'react'; // Adicionado useContext
import { VozContext } from '../App'; // Importando o contexto

function Contato() {
    // Puxando a função de fala global
    const { falarGlobal } = useContext(VozContext);

    useEffect(() => {
        falarGlobal("Página de contato. Aqui você pode pedir ajuda aos professores ou tirar dúvidas sobre as aulas.");
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const containerStyle = {
        padding: '40px',
        maxWidth: '700px',
        margin: '0 auto',
        textAlign: 'center'
    };

    const inputStyle = {
        width: '100%',
        padding: '20px',
        fontSize: '1.5rem',
        borderRadius: '15px',
        border: '4px solid #004a99',
        marginBottom: '25px',
        display: 'block',
        boxSizing: 'border-box',
        fontFamily: 'Arial, sans-serif'
    };

    const buttonStyle = {
        padding: '25px 60px',
        fontSize: '1.8rem',
        backgroundColor: '#2a9d8f',
        color: 'white',
        border: 'none',
        borderRadius: '20px',
        cursor: 'pointer',
        fontWeight: 'bold',
        boxShadow: '0 6px #1b665d',
        transition: 'all 0.2s'
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        falarGlobal("Mensagem enviada com sucesso! Em breve um professor responderá você.");
        alert("Mensagem enviada para a Fundação Santa Maria!");
    };

    return (
        <main style={containerStyle}>
            <h2 style={{ fontSize: '3rem', color: '#004a99', marginBottom: '10px' }}>Fale com a Gente</h2>
            <p style={{ fontSize: '1.6rem', marginBottom: '40px', color: '#444' }}>
                Tem alguma dúvida? Escreva para nós!
            </p>

            <form onSubmit={handleSubmit}>
                <label style={{ display: 'none' }} htmlFor="nome">Seu Nome</label>
                <input 
                    id="nome"
                    type="text" 
                    placeholder="Digite seu nome aqui" 
                    style={inputStyle}
                    onFocus={() => falarGlobal("Campo de texto: digite seu nome completo")}
                    aria-label="Digite seu nome"
                />

                <label style={{ display: 'none' }} htmlFor="mensagem">Sua Mensagem</label>
                <textarea 
                    id="mensagem"
                    placeholder="Escreva sua dúvida ou mensagem" 
                    rows="4" 
                    style={inputStyle}
                    onFocus={() => falarGlobal("Campo de texto: escreva aqui sua dúvida ou o que você precisa de ajuda")}
                    aria-label="Escreva sua mensagem"
                />

                <button 
                    type="submit"
                    style={buttonStyle}
                    onMouseEnter={() => falarGlobal("Botão verde para enviar sua mensagem")}
                    onFocus={() => falarGlobal("Botão verde para enviar sua mensagem")}
                    aria-label="Enviar mensagem agora"
                >
                    ENVIAR AGORA
                </button>
            </form>

            <div style={{ marginTop: '50px', borderTop: '2px dashed #ccc', paddingTop: '20px' }}
                 onMouseEnter={() => falarGlobal("Informações de endereço e telefone da Fundação")}
            >
                <p style={{ fontSize: '1.4rem' }}>📍 <strong>Endereço:</strong> Rua da Inclusão, 123</p>
                <p style={{ fontSize: '1.4rem' }}>📞 <strong>Telefone:</strong> (11) 4002-8922</p>
            </div>
        </main>
    );
}

export default Contato;