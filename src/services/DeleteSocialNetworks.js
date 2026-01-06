import api from './api';

export const DeleteSocialNetworks = async (id, password) => {

    const updateNameApi = process.env.REACT_APP_API_USER_DELETE_SOCIAL_NETWORKS;

    try {
        const response = await api.delete(`${updateNameApi}${id}`, { data: { password: password } });
        return response.data;
    } catch (error) {
        console.error(error.response);
        throw error.response.data;
    }
}