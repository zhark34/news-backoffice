import api from './api';

export const logoutService = async () => {

    const loginApi = process.env.REACT_APP_API_USER_LOGOUT;

    try {

        const response = await api.post(loginApi);

        return response.data;

    } catch (error) {
        console.error("Error al traer items:", error);
        throw error;
    }

}