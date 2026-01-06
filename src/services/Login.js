import api from "./api";

export const loginService = async (data) => {

    const loginApi = process.env.REACT_APP_API_USER_LOGIN;

    try {

        const resoponse = await api.post(loginApi, data);

        return resoponse.data;

    } catch (error) {
        console.error("Error al traer items:", error);
        throw error;
    }

}