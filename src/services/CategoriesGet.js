import api from './api';

export const GetCategories = async () => {

    const getCategories = process.env.REACT_APP_API_USER_GET_CATEGORIES;

    try {
        const response = await api.get(getCategories);
        return response.data.categories;
    } catch (error) {
        console.error(error.response);
        throw error.response.data;
    }
}