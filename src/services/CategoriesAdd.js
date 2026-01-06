import api from './api';

export const addCategory = async (categoryId) => {

    const addCategoriesApi = process.env.REACT_APP_API_USER_ADD_CATEGORIES;

    try {
        const response = await api.post(addCategoriesApi, { id: categoryId });
        return response.data;
    } catch (error) {
        console.error("Error al agregar categoría:", error.response?.data);
        throw error.response?.data || error;
    }
}
