import api from './api';

export const tarefaService = {
  listarPorUsuario: async (usuarioId) => {
    const response = await api.get(`/tarefas/${usuarioId}`);
    return response.data;
  },

  criar: async (dadosTarefa) => {
    const response = await api.post('/tarefas', dadosTarefa);
    return response.data;
  },

  atualizar: async (id, dadosTarefa) => {
    const response = await api.put(`/tarefas/${id}`, dadosTarefa);
    return response.data;
  },

  alterarStatus: async (id, concluida) => {
    const response = await api.patch(`/tarefas/${id}/status`, { concluida });
    return response.data;
  },

  excluir: async (id) => {
    const response = await api.delete(`/tarefas/${id}`);
    return response.data;
  },
};