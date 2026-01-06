import api from './api';

export const AddSocialNetworks = async (social_network, link_social_network, password) => {

    const updateNameApi = process.env.REACT_APP_API_USER_CREATE_SOCIAL_NETWORKS;

    try {
        const response = await api.post(updateNameApi, { social_network, link_social_network, password });
        return response.data;
    } catch (error) {
        console.error("Error al validar sesión:", error.response.data);
        throw error.response.data;
    }
}