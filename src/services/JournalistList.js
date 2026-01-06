import api from './api';

export const getJournalistListService = async () => {

    const listJournalistApi = process.env.REACT_APP_API_USER_GET;

    try {
        const response = await api.get(listJournalistApi);
        return response.data;
    } catch (error) {
        console.error("Error al obtener lista de periodistas:", error.response?.data);
        throw error.response?.data || error;
    }
}
