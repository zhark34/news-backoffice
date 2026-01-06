import api from './api';

export const updateUserEmail = async (newEmail, password) => {
    const updateEmailApi = process.env.REACT_APP_API_USER_UPDATE_EMAIL;

    try {
        const response = await api.patch(updateEmailApi, { newEmail, password });
        return response.data;
    } catch (error) {
        console.error("Error al actualizar email:", error.response?.data);
        throw error.response?.data || error;
    }
}
