import api from './api';

export const updatePhoto = async (photo, password) => {

    const updatePhotoApi = process.env.REACT_APP_API_USER_UPDATE_PHOTO;

    const formData = new FormData();
    formData.append("photo", photo);
    formData.append("password", password);

    try {
        const response = await api.patch(updatePhotoApi, formData, { headers: { "Content-Type": "multipart/form-data" } });
        return response.data;
    } catch (error) {
        console.error("Error al validar sesión:", error.response.data);
        throw error.response.data;
    }
}