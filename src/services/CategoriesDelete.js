import api from './api';

const API_URL = process.env.REACT_APP_API_USER_DELETE_CATEGORIES;

export const deleteCategory = async (categoryId) => {
    try {
        const response = await api.delete(`${API_URL}${categoryId}`);
        return response.data;
    } catch (error) {
        console.error('Error al eliminar categoría:', error);
        throw error;
    }
};
