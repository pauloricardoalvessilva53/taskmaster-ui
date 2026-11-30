import api from './api';

export const usuarioService = {
  cadastrar: async ({ nome, email, senha }) => {
    const response = await api.post('/usuarios', { nome, email, senha });
    return response.data;
  },

  login: async ({ email, senha }) => {
    const response = await api.post('/login', { email, senha });
    return response.data;
  },
};