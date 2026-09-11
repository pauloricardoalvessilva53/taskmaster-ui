import { useState } from 'react'
import './App.css'

function App() {
  const [telaAtual, setTelaAtual] = useState('login');

  if (telaAtual === 'login') {
    return (
      <div className="card">
        <h2>TaskMaster Login</h2>
        <div className="input-group">
          <label>E-mail</label>
          <input type="email" />
        </div>
        <div className="input-group">
          <label>Senha</label>
          <input type="password" />
        </div>
        <button className="btn-primary">Entrar no Sistema</button>
        <button 
          className="btn-secondary" 
          onClick={() => setTelaAtual('cadastro')}
        >
          Criar nova conta
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Novo Usuário</h2>
      <div className="input-group">
        <label>Nome Completo</label>
        <input type="text" />
      </div>
      <div className="input-group">
        <label>E-mail (Único)</label>
        <input type="email" />
      </div>
      <div className="input-group">
        <label>Senha (Mín. 8 caracteres)</label>
        <input type="password" />
      </div>
      <button className="btn-primary">Realizar Cadastro</button>
      <button 
        className="btn-secondary" 
        onClick={() => setTelaAtual('login')}
      >
        Voltar
      </button>
    </div>
  );
}

export default App