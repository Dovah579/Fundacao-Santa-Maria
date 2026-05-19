import { useState, useContext, useEffect, useRef } from 'react'; 
import { useNavigate, Link } from 'react-router-dom';
import { VozContext } from '../App'; 

// *PERFECT*

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState(''); 
  const navigate = useNavigate();
  
  const { falarGlobal } = useContext(VozContext);
  
  // Referência para colocar o foco automático no primeiro campo
  const emailInputRef = useRef(null);

  // Efeito para anunciar a página e focar no e-mail ao entrar
  useEffect(() => {
    falarGlobal("Página de Login. Digite seu e-mail para começar.");
    if (emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setErro(''); 
    
    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios')) || [];
    
    const usuarioEncontrado = usuariosSalvos.find(
      (u) => u.email && u.email.toLowerCase() === email.toLowerCase() && u.senha === senha
    ); 

    if (usuarioEncontrado) {
      onLogin(usuarioEncontrado);
      falarGlobal(`Login realizado com sucesso. Bem-vindo de volta, ${usuarioEncontrado.nome}`);
      navigate('/'); 
    } else {
      const mensagemErro = "Atenção: E-mail ou senha incorretos. Verifique os dados e tente novamente.";
      setErro(mensagemErro);
      falarGlobal(mensagemErro);
    }
  };

  // Estilo de alto contraste para baixa visão
  const inputStyle = {
    display: 'block', 
    width: '100%', 
    padding: '20px', 
    margin: '12px 0 25px 0', 
    fontSize: '1.4rem', 
    borderRadius: '12px', 
    border: '4px solid #1e293b', // Borda bem visível
    backgroundColor: '#ffffff',
    boxSizing: 'border-box',
    color: '#000000',
    outline: 'none',
    fontWeight: 'bold',
    transition: 'all 0.2s ease'
  };

  return (
    <main style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', backgroundColor: '#f8fafc' }}>
      <div 
        role="form" 
        aria-label="Formulário de Acesso"
        style={{ 
          width: '100%', 
          maxWidth: '500px', 
          padding: '50px 40px', 
          backgroundColor: '#ffffff', 
          borderRadius: '28px', 
          border: '5px solid #0ea5e9', 
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)' 
        }}
      >
        
        <header style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ color: '#0f172a', fontSize: '2.5rem', margin: '0 0 10px 0', fontWeight: '900' }}>
            Entrar
          </h1>
          <p style={{ color: '#475569', fontSize: '1.2rem', fontWeight: '600', margin: 0 }}>
            Acesse sua área de estudos.
          </p>
        </header>

        {/* ERRO COM FOCO SEMÂNTICO */}
        {erro && (
          <div 
            role="alert"
            style={{ 
              backgroundColor: '#fee2e2', 
              color: '#991b1b', 
              padding: '20px', 
              borderRadius: '12px', 
              marginBottom: '25px', 
              fontWeight: '900',
              textAlign: 'center',
              border: '3px solid #ef4444'
            }}
          >
            {erro}
          </div>
        )}
        
        <form onSubmit={handleLogin}>
          <label htmlFor="email" style={{ fontWeight: '800', fontSize: '1.3rem', color: '#1e293b' }}>
            Seu E-mail:
          </label>
          <input 
            id="email"
            ref={emailInputRef}
            type="email" 
            style={inputStyle} 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={(e) => {
              e.target.style.borderColor = '#0ea5e9'; 
              falarGlobal("Campo de e-mail. Digite o endereço cadastrado.");
            }}
            onBlur={(e) => e.target.style.borderColor = '#1e293b'}
            placeholder="email@exemplo.com"
            required
          />

          <label htmlFor="senha" style={{ fontWeight: '800', fontSize: '1.3rem', color: '#1e293b' }}>
            Sua Senha:
          </label>
          <input 
            id="senha"
            type="password" 
            style={inputStyle} 
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            onFocus={(e) => {
              e.target.style.borderColor = '#0ea5e9';
              falarGlobal("Campo de senha. Digite sua senha secreta.");
            }}
            onBlur={(e) => e.target.style.borderColor = '#1e293b'}
            placeholder="Digite aqui"
            required
          />

          <button 
            type="submit" 
            style={{
              width: '100%', padding: '22px', backgroundColor: '#0ea5e9', color: 'white',
              border: 'none', borderRadius: '15px', fontSize: '1.5rem', fontWeight: '900', 
              cursor: 'pointer', transition: 'all 0.2s', marginTop: '15px',
              textTransform: 'uppercase', letterSpacing: '1px'
            }}
            onMouseEnter={() => falarGlobal("Botão: Entrar no sistema")}
            onFocus={() => falarGlobal("Botão: Entrar no sistema")}
          >
            CONECTAR AGORA
          </button>
        </form>

        <footer style={{ marginTop: '40px', textAlign: 'center', borderTop: '3px solid #f1f5f9', paddingTop: '30px' }}>
          <p style={{ fontSize: '1.1rem', color: '#64748b', marginBottom: '15px', fontWeight: '600' }}>
            Ainda não é aluno?
          </p>
          <Link 
            to="/cadastro" 
            style={{ 
              color: '#059669', 
              fontWeight: '900', 
              fontSize: '1.3rem', 
              textDecoration: 'underline',
              padding: '10px'
            }}
            onMouseEnter={() => falarGlobal("Link: Criar uma conta nova")}
            onFocus={() => falarGlobal("Link: Criar uma conta nova")}
          >
            CRIAR MINHA CONTA
          </Link>
        </footer>
      </div>
    </main>
  );
}

export default Login;