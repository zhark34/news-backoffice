import api from './api';

export const deleteUserSession = async (sessionId) => {
    const deleteSessionApi = process.env.REACT_APP_API_USER_DELETE_SESSION;

    try {
        const response = await api.delete(`${deleteSessionApi}${encodeURIComponent(sessionId)}`);
        return response.data;
    } catch (error) {
        console.error("Error al eliminar sesión:", error.response?.data);
        throw error.response?.data || error;
    }
}
