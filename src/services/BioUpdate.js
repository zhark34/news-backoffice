import api from './api';

export const updateBio = async (bio, password) => {

    const updateNameApi = process.env.REACT_APP_API_USER_UPDATE_BIO;

    try {
        const response = await api.patch(updateNameApi, { bio, password });
        return response.data;
    } catch (error) {
        console.error("Error al validar sesión:", error.response.data);
        throw error.response.data;
    }
}