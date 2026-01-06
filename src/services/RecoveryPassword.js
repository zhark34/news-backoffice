import api from './api';

export const recoveryPasswordService = async (email) => {

    const recoveryApi = process.env.REACT_APP_API_USER_PASSWORD_FORGET;

    try {
        const response = await api.patch(recoveryApi, { email });
        return response.data;
    } catch (error) {
        console.error("Error al enviar solicitud de recuperación:", error.response?.data);
        throw error.response?.data || error;
    }
}
