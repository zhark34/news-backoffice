import api from './api';

export const updateName = async (name, password) => {

    const updateNameApi = process.env.REACT_APP_API_USER_UPDATE_NAME;

    try {
        const response = await api.patch(updateNameApi, { name, password });
        return response.data;
    } catch (error) {
        console.error("Error al validar sesión:", error.response.data);
        throw error.response.data;
    }
}