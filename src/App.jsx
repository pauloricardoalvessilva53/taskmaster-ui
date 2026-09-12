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
        <button 
          className="btn-primary"
          onClick={() => setTelaAtual('dashboard')}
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

  if (telaAtual === 'nova-tarefa') {
    return (
      <div className="card">
        <h2>Cadastrar Nova Tarefa</h2>
        <div className="input-group">
          <label>Título da Tarefa *</label>
          <input type="text" placeholder="Ex: Analisar balancetes" />
        </div>
        <div className="input-group">
          <label>Descrição</label>
          <textarea placeholder="Detalhes adicionais..."></textarea>
        </div>
        
        <div className="row">
          <div className="input-group">
            <label>Vencimento *</label>
            <input type="date" />
          </div>
          <div className="input-group">
            <label>Lembrete (Hora)</label>
            <input type="time" />
          </div>
        </div>

        <div className="input-group">
          <label>Prioridade *</label>
          <select defaultValue="Média">
            <option value="Baixa">Baixa</option>
            <option value="Média">Média</option>
            <option value="Alta">Alta</option>
          </select>
        </div>
        
        <button 
          className="btn-primary" 
          onClick={() => setTelaAtual('dashboard')}
        >
          Salvar Tarefa
        </button>
        <button 
          className="btn-secondary" 
          onClick={() => setTelaAtual('dashboard')}
        >
          Cancelar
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
          <button 
            className="btn-primary btn-sm"
            onClick={() => setTelaAtual('nova-tarefa')} // Leva para Nova Tarefa
          >
            + Nova Tarefa
          </button>
          <button 
            className="btn-danger btn-sm"
            onClick={() => setTelaAtual('login')}
          >
            Sair
          </button>
        </div>
      </header>

      <div className="card dashboard-card">
        <h3>Suas Atividades Diárias</h3>
        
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