import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('lumina_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const login = (data: { email: string; password: string }) =>
  API.post('/auth/login', data);

export const signup = (data: { username: string; email: string; password: string }) =>
  API.post('/auth/signup', data);

export const getUser = () => API.get('/user/me');

export const getTasks = () => API.get('/tasks');

export const createTask = (data: {
  title: string;
  description: string;
  lifeArea: string;
  xpReward: number;
  dueDate: string;
}) => API.post('/tasks', data);

export const updateTask = (id: string, data: { status: string }) =>
  API.put(`/tasks/${id}`, data);

export const completeTask = (id: string) =>
  API.post(`/tasks/${id}/complete`);

export const generateAITasks = () => API.post('/tasks/generate');

export const getPosts = () => API.get('/community/posts');

export const createPost = (data: { title: string; content: string; tags: string[] }) =>
  API.post('/community/posts', data);

export const votePost = (id: string, direction: 'up' | 'down') =>
  API.post(`/community/posts/${id}/vote`, { direction });

export const getLeaderboard = () => API.get('/leaderboard');

export const updateAvatar = (data: Record<string, string>) =>
  API.put('/user/avatar', data);

export default API;
