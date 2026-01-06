import api from './api';

export const updateUserPassword = async (password, newPassword) => {
    const updatePasswordApi = process.env.REACT_APP_API_USER_UPDATE_PASSWORD;

    try {
        const response = await api.patch(updatePasswordApi, { password, newPassword });
        return response.data;
    } catch (error) {
        console.error("Error al actualizar contraseña:", error.response?.data);
        throw error.response?.data || error;
    }
}
