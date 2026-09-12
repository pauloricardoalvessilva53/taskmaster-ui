import { useState } from 'react'
import './App.css'

function App() {
  // Agora temos três telas possíveis: 'login', 'cadastro' e 'dashboard'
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
        <button 
          className="btn-primary"
          onClick={() => setTelaAtual('dashboard')} // Leva para o Dashboard
        >
          Entrar no Sistema
        </button>
        <button 
          className="btn-secondary" 
          onClick={() => setTelaAtual('cadastro')}
        >
          Criar nova conta
        </button>
      </div>
    );
  }

  if (telaAtual === 'cadastro') {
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

  // --- TELA PRINCIPAL (DASHBOARD) ---
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>Olá, paulo!</h2>
        <div className="header-buttons">
          <button className="btn-primary btn-sm">+ Nova Tarefa</button>
          <button 
            className="btn-danger btn-sm"
            onClick={() => setTelaAtual('login')} // Faz o logout voltando pro Login
          >
            Sair
          </button>
        </div>
      </header>

      <div className="card dashboard-card">
        <h3>Suas Atividades Diárias</h3>
        
        {/* Exemplo de Tarefa conforme o protótipo */}
        <div className="task-list">
          <div className="task-item">
            <div className="task-info">
              <h4>projeto integrador</h4>
              <p>revisar projeto</p>
              <span className="task-meta">Prazo: 14/04/2026 | 🔔 15:26 - Prioridade: ALTA</span>
            </div>
            <div className="task-actions">
              <input type="checkbox" title="Marcar como concluída" />
              <span title="Editar">✏️</span>
              <span title="Excluir">🗑️</span>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}

export default App