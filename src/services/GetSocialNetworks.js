import api from './api';

export const getSocialNetworks = async (user) => {

    const getSocialNetworks = process.env.REACT_APP_API_USER_GET_SOCIAL_NETWORKS;

    try {
        const response = await api.get(getSocialNetworks + user);
        return response.data;
    } catch (error) {
        console.error("Error al validar sesión:", error.response.data);
        throw error.response.data;
    }
}