import api from './api';

export const resetPasswordService = async (token, password) => {

    const resetApi = process.env.REACT_APP_API_USER_RECOVERY_RESET;

    try {
        const response = await api.patch(resetApi, { token, password });
        return response.data;
    } catch (error) {
        console.error("Error al restablecer contraseña:", error.response?.data);
        throw error.response?.data || error;
    }
}
