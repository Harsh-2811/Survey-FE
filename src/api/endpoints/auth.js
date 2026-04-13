import client from '../client';

export const authApi = {
  login(credentials) {
    return client.post('/accounts/token/', credentials);
  },

  register(data) {
    return client.post('/accounts/register/', data);
  },

  refreshToken(refresh) {
    return client.post('/accounts/token/refresh/', { refresh });
  },

  getProfile() {
    return client.get('/accounts/me/');
  },

  logout(refresh) {
    return client.post('/accounts/logout/', { refresh });
  },
};
