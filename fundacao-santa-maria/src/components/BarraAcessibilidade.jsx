import { useContext } from 'react';
import { VozContext } from '../App';

function BarraAcessibilidade({ aumentarFonte, diminuirFonte, resetarFonte, vozAtiva, setVozAtiva }) {
  
  const { falarGlobal } = useContext(VozContext);

  // Função interna para garantir que avisos do sistema sempre falem,
  // mesmo que o estado global esteja prestes a mudar.
  const avisoSistema = (texto) => {
    window.speechSynthesis.cancel(); // Para o que estiver falando
    const mensagem = new SpeechSynthesisUtterance(texto);
    mensagem.lang = 'pt-BR';
    window.speechSynthesis.speak(mensagem);
  };

  const toggleVoz = () => {
    const novoEstado = !vozAtiva;

    if (novoEstado) {
      // Se está LIGANDO: primeiro muda o estado, depois avisa
      setVozAtiva(true);
      localStorage.setItem('vozAtiva', JSON.stringify(true));
      setTimeout(() => {
        avisoSistema("Voz ligada");
      }, 100);
    } else {
      // Se está DESLIGANDO: primeiro avisa o usuário cego, depois silencia o sistema
      avisoSistema("Voz desligada");
      
      // O timeout aqui garante que a mensagem "Voz desligada" comece a ser processada
      // pelo navegador antes de o React bloquear as próximas falas.
      setTimeout(() => {
        setVozAtiva(false);
        localStorage.setItem('vozAtiva', JSON.stringify(false));
      }, 100);
    }
  };

  const btnStyle = {
    padding: '8px 15px',
    cursor: 'pointer',
    borderRadius: '8px',
    border: 'none',
    fontWeight: 'bold',
    fontSize: '1rem',
    backgroundColor: '#fff',
    color: '#333',
    transition: 'transform 0.1s active'
  };

  return (
    <div style={{ backgroundColor: '#1a1a1a', color: 'white', padding: '15px', display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' }}>
      <button 
        onClick={aumentarFonte}
        onMouseEnter={() => falarGlobal("Aumentar tamanho da letra")}
        onFocus={() => falarGlobal("Aumentar tamanho da letra")}
        aria-label="Aumentar tamanho da letra"
        style={btnStyle}
      >
        A+
      </button>

      <button 
        onClick={diminuirFonte}
        onMouseEnter={() => falarGlobal("Diminuir tamanho da letra")}
        onFocus={() => falarGlobal("Diminuir tamanho da letra")}
        aria-label="Diminuir tamanho da letra"
        style={btnStyle}
      >
        A-
      </button>

      <button 
        onClick={resetarFonte}
        onMouseEnter={() => falarGlobal("Tamanho da letra padrão")}
        onFocus={() => falarGlobal("Tamanho da letra padrão")}
        aria-label="Voltar ao tamanho de letra padrão"
        style={btnStyle}
      >
        Padrão
      </button>

      <button 
        onClick={toggleVoz} 
        // O feedback de hover continua funcionando enquanto a voz estiver ativa
        onMouseEnter={() => falarGlobal(vozAtiva ? "Desligar voz" : "")} 
        onFocus={() => falarGlobal(vozAtiva ? "Desligar voz" : "")}
        aria-label={vozAtiva ? "Desligar narração por voz" : "Ligar narração por voz"}
        style={{ 
          ...btnStyle,
          backgroundColor: vozAtiva ? '#2a9d8f' : '#e74c3c', 
          color: 'white',
          minWidth: '130px'
        }}
      >
        {vozAtiva ? '🔊 Voz Ativa' : '🔇 Voz Muda'}
      </button>
    </div>
  );
}

export default BarraAcessibilidade;