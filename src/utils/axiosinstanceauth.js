import axios from 'axios';

import { CONFIG } from 'src/config-global';

export const axiosInstance = axios.create({ baseURL: CONFIG.loginurl});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject((error.response && error.response.data) || 'Something went wrong!')
);

export default axiosInstance;