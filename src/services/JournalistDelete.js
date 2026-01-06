import api from './api';

export const deleteJournalistService = async (id) => {

    const deleteJournalistApi = process.env.REACT_APP_API_USER_JOURNALIST_DELETE;

    try {
        // Assuming the ID is appended to the URL as per standard REST conventions
        const response = await api.delete(`${deleteJournalistApi}/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error al eliminar periodista:", error.response?.data);
        throw error.response?.data || error;
    }
}
