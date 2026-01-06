import api from './api';

export const createJournalistService = async (data) => {

    const createJournalistApi = process.env.REACT_APP_API_USER_JOURNALIST_CREATE;

    try {
        const response = await api.post(createJournalistApi, data);
        return response.data;
    } catch (error) {
        console.error("Error al crear periodista:", error.response?.data);
        throw error.response?.data || error;
    }
}
