import api from './api';

export const getJournalistCategories = async (journalistId) => {

    const getCategoriesApi = process.env.REACT_APP_API_USER_GET_ONE_CATEGORIES;

    try {
        const response = await api.get(`${getCategoriesApi}${journalistId}`);
        const assignments = response.data.message || [];

        const categories = assignments.map(assignment => assignment.category).filter(Boolean);

        return categories;
    } catch (error) {
        console.error("Error al obtener categorías del periodista:", error.response?.data);
        throw error.response?.data || error;
    }
}
