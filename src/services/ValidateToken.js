import api from './api';

export const verifySession = async () => {
    const loginApi = process.env.REACT_APP_API_USER_VALIDATE;

    try {
        const response = await api.get(loginApi);
        return response.data;
    } catch (error) {
        console.error("Error al validar sesión:", error.response.data);
        throw error.response.data;
    }
}