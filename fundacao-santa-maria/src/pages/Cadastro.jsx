import { useState, useContext, useEffect } from 'react'; 
import { useNavigate, Link } from 'react-router-dom';
import { VozContext } from '../App'; 

 // *PERFECT*

function Cadastro() {
  // Estados simplificados: apenas o essencial para a conta
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [cargo, setCargo] = useState('aluno');
  const [chaveSeguranca, setChaveSeguranca] = useState('');
  
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState(''); 
  
  const navigate = useNavigate();
  const { falarGlobal } = useContext(VozContext);

  const CHAVE_MESTRA_PROFESSOR = "FSM2026"; 


  // Narração inicial ao carregar a página
  useEffect(() => {
    falarGlobal("Página de criação de conta. Preencha seu nome, e-mail e senha abaixo.");
  }, []);

  const handleCadastro = (e) => {
    e.preventDefault();
    setErro('');
    setSucesso('');

    // Validação Professor
    if (cargo === 'professor' && chaveSeguranca !== CHAVE_MESTRA_PROFESSOR) {
      const msg = "Chave de segurança incorreta. Verifique com a coordenação.";
      setErro(msg);
      falarGlobal(msg);
      return;
    }

    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios')) || [];
    
    // Verificação de duplicidade pelo e-mail
    if (usuariosSalvos.some(u => u.email && u.email.toLowerCase() === email.toLowerCase())) {
      const msg = "Este e-mail já está em uso. Tente outro ou vá para a tela de login.";
      setErro(msg);
      falarGlobal(msg);
      return;
    }
    
    const novoUsuario = { 
      nome, 
      email: email.toLowerCase(),
      senha, 
      cargo, 
      tipo: cargo,
      // Como o foco agora é visual, definimos isso internamente sem perguntar ao usuário
      deficiencia: 'visual' 
    };

    usuariosSalvos.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuariosSalvos));

    const msgSucesso = "Conta criada com sucesso! Redirecionando para o login.";
    setSucesso(msgSucesso);
    falarGlobal(msgSucesso);
    
    setTimeout(() => {
      navigate('/login');
    }, 2000);
  };

  const inputStyle = {
    display: 'block',
    width: '100%', 
    padding: '18px 20px', 
    margin: '10px 0 25px 0',
    fontSize: '1.2rem', 
    borderRadius: '12px', 
    border: '3px solid #cbd5e1', // Borda mais grossa para ajudar quem tem baixa visão
    backgroundColor: '#f8fafc',
    boxSizing: 'border-box',
    color: '#1e293b',
    outline: 'none',
    transition: 'all 0.3s'
  };

  return (
    <main style={{ padding: '40px 20px', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div style={{
        width: '100%', maxWidth: '500px', padding: '40px',
        backgroundColor: '#ffffff', borderRadius: '24px', border: '4px solid #10b981',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
      }}>
        
        <header style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ color: '#10b981', fontSize: '2.2rem', margin: '0 0 10px 0', fontWeight: '900' }}>
            Criar Conta
          </h1>
          <p style={{ color: '#64748b', fontSize: '1.2rem', margin: 0 }}>
            Portal de Acessibilidade Visual
          </p>
        </header>

        {erro && (
          <div role="alert" style={{ backgroundColor: '#fef2f2', color: '#ef4444', padding: '20px', borderRadius: '12px', marginBottom: '20px', fontWeight: 'bold', border: '2px solid #ef4444' }}>
            {erro}
          </div>
        )}

        {sucesso && (
          <div role="alert" style={{ backgroundColor: '#ecfdf5', color: '#10b981', padding: '20px', borderRadius: '12px', marginBottom: '20px', fontWeight: 'bold', border: '2px solid #10b981' }}>
            {sucesso}
          </div>
        )}
        
        <form onSubmit={handleCadastro}>
          <label style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#334155' }}>Nome Completo:</label>
          <input 
            type="text" 
            style={inputStyle} 
            value={nome} 
            onChange={(e) => setNome(e.target.value)} 
            onFocus={(e) => { 
              e.target.style.borderColor = '#10b981'; 
              falarGlobal("Digite seu nome completo."); 
            }}
            onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
            placeholder="Ex: Júlio de Tal"
            required 
          />

          <label style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#334155' }}>E-mail:</label>
          <input 
            type="email" 
            style={inputStyle} 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            onFocus={(e) => { 
              e.target.style.borderColor = '#10b981'; 
              falarGlobal("Digite seu e-mail para acesso."); 
            }}
            onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
            placeholder="Ex: seuemail@escola.com"
            required 
          />

          <label style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#334155' }}>Crie uma Senha:</label>
          <input 
            type="password" 
            style={inputStyle} 
            value={senha} 
            onChange={(e) => setSenha(e.target.value)} 
            onFocus={(e) => { 
              e.target.style.borderColor = '#10b981'; 
              falarGlobal("Crie uma senha de acesso."); 
            }}
            onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
            placeholder="Mínimo 6 dígitos"
            required 
          />

          <label style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#334155' }}>Tipo de Perfil:</label>
          <select 
            style={inputStyle} 
            value={cargo} 
            onChange={(e) => setCargo(e.target.value)}
            onFocus={() => falarGlobal("Selecione entre perfil Aluno ou perfil Professor.")}
          >
            <option value="aluno">Sou Aluno</option>
            <option value="professor">Sou Professor</option>
          </select>

          {/* Campo de segurança exclusivo para professores */}
          {cargo === 'professor' && (
            <div style={{ backgroundColor: '#fffbeb', padding: '20px', borderRadius: '15px', marginBottom: '20px', border: '2px solid #fcd34d' }}>
              <label style={{ fontWeight: 'bold', color: '#b45309' }}>Chave de Segurança:</label>
              <input 
                type="text" 
                style={{...inputStyle, marginTop: '10px', backgroundColor: '#ffffff'}} 
                value={chaveSeguranca} 
                onChange={(e) => setChaveSeguranca(e.target.value)}
                onFocus={() => falarGlobal("Digite a chave secreta de professor.")}
                placeholder="Código da escola"
              />
            </div>
          )}

          <button type="submit" disabled={!!sucesso} style={{
            width: '100%', padding: '20px', backgroundColor: '#10b981', 
            color: 'white', border: 'none', borderRadius: '15px', fontSize: '1.4rem', fontWeight: 'bold', 
            cursor: 'pointer', marginTop: '10px'
          }}
          onMouseEnter={() => falarGlobal("Botão Finalizar Cadastro")}
          >
            {sucesso ? 'PROCESSANDO...' : 'FINALIZAR CADASTRO'}
          </button>
        </form>

        <footer style={{ marginTop: '30px', textAlign: 'center', borderTop: '2px solid #f1f5f9', paddingTop: '20px' }}>
          <Link 
            to="/login" 
            style={{ color: '#64748b', fontWeight: 'bold', fontSize: '1.1rem', textDecoration: 'none' }}
            onMouseEnter={() => falarGlobal("Já tem uma conta? Voltar para o Login.")}
          >
            ← Já tenho conta. Ir para Login
          </Link>
        </footer>
      </div>
    </main>
  );
}

export default Cadastro;