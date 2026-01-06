import api from './api';

export const getUserSessions = async (userId) => {

    const getSessionsApi = process.env.REACT_APP_API_USER_GET_ONE_SESSION;

    try {
        const response = await api.get(`${getSessionsApi}${userId}`);
        return response.data;
    } catch (error) {
        console.error("Error al obtener sesiones:", error.response?.data);
        throw error.response?.data || error;
    }
}
