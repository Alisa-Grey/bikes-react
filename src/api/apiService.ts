import axios, { type AxiosInstance } from 'axios';

import { BASE_URL } from './config';

const apiService: AxiosInstance = axios.create({
  baseURL: BASE_URL,
});

export default apiService;
