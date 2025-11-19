import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
  headers: {
    'x-api-key': 'AIzaSyCNfgGLVhEo6WopNH0GmOpYluO9Q5MYB8U',
  },
});

export default api;