import axios from 'axios';

const api = axios.create({
    withCredentials: true
});

api.interceptors.response.use(
    (response) => {
        if (response.data && response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
