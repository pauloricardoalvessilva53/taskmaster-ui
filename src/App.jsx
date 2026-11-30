import { useState, useEffect } from 'react';
import './App.css';
import { usuarioService } from './services/usuarioService';
import { tarefaService } from './services/tarefaService';

function App() {
  const [usuarioLogado, setUsuarioLogado] = useState(() => {
    const salvo = localStorage.getItem('taskmaster_usuario');
    return salvo ? JSON.parse(salvo) : null;
  });

  const [telaAtual, setTelaAtual] = useState(() => {
    return localStorage.getItem('taskmaster_usuario') ? 'dashboard' : 'login';
  });

  // Estados do ciclo de vida da requisição
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingTarefas, setIsLoadingTarefas] = useState(false);
  const [feedback, setFeedback] = useState({ tipo: '', texto: '' });

  // Campos de Login e Cadastro
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  // Lista e campos de Tarefas
  const [tarefas, setTarefas] = useState([]);
  const [tarefaEditandoId, setTarefaEditandoId] = useState(null);
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [vencimento, setVencimento] = useState('');
  const [lembrete, setLembrete] = useState('');
  const [prioridade, setPrioridade] = useState('Média');

  const limparFeedback = () => setFeedback({ tipo: '', texto: '' });

  const extrairMensagemErro = (error) => {
    if (error.response?.data?.erro) {
      return error.response.data.erro;
    }
    return 'Não foi possível conectar à API. Verifique se o servidor está rodando na porta 3000.';
  };

  const carregarTarefas = async (usuarioId) => {
    setIsLoadingTarefas(true);
    try {
      const lista = await tarefaService.listarPorUsuario(usuarioId);
      setTarefas(lista);
    } catch (error) {
      setFeedback({ tipo: 'erro', texto: extrairMensagemErro(error) });
    } finally {
      setIsLoadingTarefas(false);
    }
  };

  useEffect(() => {
    if (telaAtual === 'dashboard' && usuarioLogado?.id) {
      carregarTarefas(usuarioLogado.id);
    }
  }, [telaAtual, usuarioLogado]);

  // --- LOGIN ---
  const handleLogin = async (e) => {
    e.preventDefault();
    limparFeedback();

    if (!email.trim() || !senha.trim()) {
      setFeedback({ tipo: 'erro', texto: 'Preencha o e-mail e a senha.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const resposta = await usuarioService.login({ email, senha });
      setUsuarioLogado(resposta.usuario);
      localStorage.setItem('taskmaster_usuario', JSON.stringify(resposta.usuario));
      setEmail('');
      setSenha('');
      setFeedback({ tipo: 'sucesso', texto: resposta.mensagem });
      setTelaAtual('dashboard');
    } catch (error) {
      setFeedback({ tipo: 'erro', texto: extrairMensagemErro(error) });
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- CADASTRO DE USUÁRIO ---
  const handleCadastro = async (e) => {
    e.preventDefault();
    limparFeedback();

    if (!nome.trim() || !email.trim() || !senha.trim()) {
      setFeedback({ tipo: 'erro', texto: 'Todos os campos são obrigatórios.' });
      return;
    }
    if (senha.length < 8) {
      setFeedback({ tipo: 'erro', texto: 'A senha deve ter no mínimo 8 caracteres.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const resposta = await usuarioService.cadastrar({ nome, email, senha });
      setNome('');
      setSenha('');
      setFeedback({ tipo: 'sucesso', texto: `${resposta.mensagem} Faça login para continuar.` });
      setTelaAtual('login');
    } catch (error) {
      setFeedback({ tipo: 'erro', texto: extrairMensagemErro(error) });
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- SALVAR (CRIAR OU EDITAR) TAREFA ---
  const handleSalvarTarefa = async (e) => {
    e.preventDefault();
    limparFeedback();

    if (titulo.trim() === '') {
      setFeedback({ tipo: 'erro', texto: 'O campo "Título da Tarefa" é obrigatório!' });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        titulo,
        descricao,
        vencimento,
        lembrete,
        prioridade,
        usuario_id: usuarioLogado.id,
      };

      if (tarefaEditandoId) {
        await tarefaService.atualizar(tarefaEditandoId, payload);
        setFeedback({ tipo: 'sucesso', texto: 'Tarefa atualizada com sucesso!' });
      } else {
        await tarefaService.criar(payload);
        setFeedback({ tipo: 'sucesso', texto: 'Tarefa cadastrada com sucesso!' });
      }

      limparFormularioTarefa();
      setTelaAtual('dashboard');
    } catch (error) {
      setFeedback({ tipo: 'erro', texto: extrairMensagemErro(error) });
    } finally {
      setIsSubmitting(false);
    }
  };

  const limparFormularioTarefa = () => {
    setTarefaEditandoId(null);
    setTitulo('');
    setDescricao('');
    setVencimento('');
    setLembrete('');
    setPrioridade('Média');
  };

  const abrirEdicao = (tarefa) => {
    limparFeedback();
    setTarefaEditandoId(tarefa.id);
    setTitulo(tarefa.titulo);
    setDescricao(tarefa.descricao || '');
    setVencimento(tarefa.vencimento || '');
    setLembrete(tarefa.lembrete || '');
    setPrioridade(tarefa.prioridade || 'Média');
    setTelaAtual('nova-tarefa');
  };

  const handleToggleConcluida = async (tarefa) => {
    limparFeedback();
    const novoStatus = tarefa.concluida ? 0 : 1;
    try {
      await tarefaService.alterarStatus(tarefa.id, novoStatus);
      setTarefas((anteriores) =>
        anteriores.map((t) => (t.id === tarefa.id ? { ...t, concluida: novoStatus } : t))
      );
    } catch (error) {
      setFeedback({ tipo: 'erro', texto: extrairMensagemErro(error) });
    }
  };

  const handleExcluirTarefa = async (id) => {
    limparFeedback();
    try {
      await tarefaService.excluir(id);
      setTarefas((anteriores) => anteriores.filter((t) => t.id !== id));
      setFeedback({ tipo: 'sucesso', texto: 'Tarefa excluída com sucesso!' });
    } catch (error) {
      setFeedback({ tipo: 'erro', texto: extrairMensagemErro(error) });
    }
  };

  const handleSair = () => {
    localStorage.removeItem('taskmaster_usuario');
    setUsuarioLogado(null);
    setTarefas([]);
    limparFeedback();
    setTelaAtual('login');
  };

  const renderFeedback = () => {
    if (!feedback.texto) return null;
    const isErro = feedback.tipo === 'erro';
    return (
      <div
        style={{
          padding: '10px 12px',
          borderRadius: '6px',
          marginBottom: '12px',
          fontSize: '14px',
          backgroundColor: isErro ? '#fdecea' : '#eafaf1',
          color: isErro ? '#b71c1c' : '#1e7e34',
          border: `1px solid ${isErro ? '#f5c6cb' : '#c3e6cb'}`,
        }}
      >
        {feedback.texto}
      </div>
    );
  };

  if (telaAtual === 'login') {
    return (
      <form className="card" onSubmit={handleLogin}>
        <h2>TaskMaster Login</h2>
        {renderFeedback()}
        <div className="input-group">
          <label>E-mail</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting}
          />
        </div>
        <div className="input-group">
          <label>Senha</label>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            disabled={isSubmitting}
          />
        </div>
        <button className="btn-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Entrando...' : 'Entrar no Sistema'}
        </button>
        <button
          className="btn-secondary"
          type="button"
          disabled={isSubmitting}
          onClick={() => {
            limparFeedback();
            setTelaAtual('cadastro');
          }}
        >
          Criar nova conta
        </button>
      </form>
    );
  }

  if (telaAtual === 'cadastro') {
    return (
      <form className="card" onSubmit={handleCadastro}>
        <h2>Novo Usuário</h2>
        {renderFeedback()}
        <div className="input-group">
          <label>Nome Completo</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            disabled={isSubmitting}
          />
        </div>
        <div className="input-group">
          <label>E-mail (Único)</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting}
          />
        </div>
        <div className="input-group">
          <label>Senha (Mín. 8 caracteres)</label>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            disabled={isSubmitting}
          />
        </div>
        <button className="btn-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Enviando...' : 'Realizar Cadastro'}
        </button>
        <button
          className="btn-secondary"
          type="button"
          disabled={isSubmitting}
          onClick={() => {
            limparFeedback();
            setTelaAtual('login');
          }}
        >
          Voltar
        </button>
      </form>
    );
  }

  if (telaAtual === 'nova-tarefa') {
    return (
      <form className="card" onSubmit={handleSalvarTarefa}>
        <h2>{tarefaEditandoId ? 'Editar Tarefa' : 'Cadastrar Nova Tarefa'}</h2>
        {renderFeedback()}
        <div className="input-group">
          <label>Título da Tarefa *</label>
          <input
            type="text"
            placeholder="Ex: Finalizar integração UI/API"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            disabled={isSubmitting}
          />
        </div>
        <div className="input-group">
          <label>Descrição</label>
          <textarea
            placeholder="Detalhes adicionais..."
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            disabled={isSubmitting}
          ></textarea>
        </div>

        <div className="row">
          <div className="input-group">
            <label>Vencimento</label>
            <input
              type="date"
              value={vencimento}
              onChange={(e) => setVencimento(e.target.value)}
              disabled={isSubmitting}
            />
          </div>
          <div className="input-group">
            <label>Lembrete (Hora)</label>
            <input
              type="time"
              value={lembrete}
              onChange={(e) => setLembrete(e.target.value)}
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="input-group">
          <label>Prioridade *</label>
          <select
            value={prioridade}
            onChange={(e) => setPrioridade(e.target.value)}
            disabled={isSubmitting}
          >
            <option value="Baixa">Baixa</option>
            <option value="Média">Média</option>
            <option value="Alta">Alta</option>
          </select>
        </div>

        <button className="btn-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Salvando...' : tarefaEditandoId ? 'Atualizar Tarefa' : 'Salvar Tarefa'}
        </button>
        <button
          className="btn-secondary"
          type="button"
          disabled={isSubmitting}
          onClick={() => {
            limparFormularioTarefa();
            limparFeedback();
            setTelaAtual('dashboard');
          }}
        >
          Cancelar
        </button>
      </form>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>Olá, {usuarioLogado?.nome || 'Usuário'}!</h2>
        <div className="header-buttons">
          <button
            className="btn-primary btn-sm"
            onClick={() => {
              limparFormularioTarefa();
              limparFeedback();
              setTelaAtual('nova-tarefa');
            }}
          >
            + Nova Tarefa
          </button>
          <button className="btn-danger btn-sm" onClick={handleSair}>
            Sair
          </button>
        </div>
      </header>

      <div className="card dashboard-card">
        <h3>Suas Atividades Diárias</h3>
        {renderFeedback()}

        <div className="task-list">
          {isLoadingTarefas ? (
            <p style={{ textAlign: 'center', color: '#777' }}>Carregando tarefas...</p>
          ) : tarefas.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#777' }}>Nenhuma tarefa cadastrada.</p>
          ) : (
            tarefas.map((tarefa) => (
              <div
                className="task-item"
                key={tarefa.id}
                style={{
                  opacity: tarefa.concluida ? 0.65 : 1,
                  borderLeft: `4px solid ${
                    tarefa.prioridade === 'Alta'
                      ? '#e74c3c'
                      : tarefa.prioridade === 'Média'
                      ? '#f39c12'
                      : '#2ecc71'
                  }`,
                }}
              >
                <div className="task-info">
                  <h4 style={{ textDecoration: tarefa.concluida ? 'line-through' : 'none' }}>
                    {tarefa.titulo}
                  </h4>
                  <p>{tarefa.descricao}</p>
                  <span className="task-meta">
                    {tarefa.vencimento ? `Prazo: ${tarefa.vencimento}` : 'Sem prazo'}{' '}
                    {tarefa.lembrete && `| 🔔 ${tarefa.lembrete}`} - Prioridade:{' '}
                    {(tarefa.prioridade || 'Média').toUpperCase()}
                  </span>
                </div>
                <div className="task-actions">
                  <input
                    type="checkbox"
                    checked={Boolean(tarefa.concluida)}
                    onChange={() => handleToggleConcluida(tarefa)}
                    title="Marcar como concluída"
                  />
                  <span
                    style={{ cursor: 'pointer' }}
                    onClick={() => abrirEdicao(tarefa)}
                    title="Editar"
                  >
                    ✏️
                  </span>
                  <span
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleExcluirTarefa(tarefa.id)}
                    title="Excluir"
                  >
                    🗑️
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;